import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { Home, MapPin, Sparkles } from 'lucide-react';
import useStore from '../../store/useStore';
import { PLAYABLE_STATES } from '../../data/indiaStates';
import indiaMapSvgRaw from '../../assets/india copy.svg?raw';
import useSound from 'use-sound';
import correctSfx from '../../assets/sounds/correct.mp3';
import wrongSfx from '../../assets/sounds/wrong.mp3';
import winSfx from '../../assets/sounds/win.mp3';

// ---------------------------------------------------------------------------
// IndiaMapGame
//
// How it works:
// - PLAYABLE_STATES holds every state the game can quiz on. On load (and
//   after every correct answer) pickNewState() chooses a random state that
//   hasn't been found yet as the new `targetState`, shown in the question
//   card ("Where is <state>?").
// - Clicking the raw, injected SVG map (`onClick` bubbles up from whatever
//   <path> was clicked) checks the clicked path's `id` against
//   `targetState.id`.
//     - Correct: the state is added to the permanent `foundStates` list
//       (so it stays colored/labeled for the rest of the game), a brief
//       glow (`pulseState`) plays, confetti fires, score goes up, and a
//       new target is picked after a short delay.
//     - Wrong: that path flashes red and shakes briefly, nothing else
//       changes.
// - `foundStates` never resets mid-game, which is what makes the map
//   "fill in" permanently as students play — each correct state gets a
//   dot-and-leader-line label (see labelFoundState) written directly onto
//   the SVG, so past answers stay visible as a learning reference.
// - When every state has been found, the game reports GAME_OVER via the
//   shared store instead of picking another target.
//
// IMPORTANT: the label animations (dot pop / line draw / text fade) live in
// a stylesheet injected ONCE into <head> on mount — not in the component's
// per-render <style> block. Re-writing a <style> tag's textContent forces
// the browser to re-parse the whole sheet, which can restart CSS animations
// on every element still using those classes. Since this component
// re-renders often (confetti, wrong-click flashes, etc.), keeping the
// label styles in a per-render block was resetting them to their
// invisible "start" state before they ever finished appearing — that's
// why labels weren't showing up. Only the truly dynamic, per-id color
// rules (found fill / pulse glow / wrong shake) stay in the small
// per-render <style> below.
// ---------------------------------------------------------------------------

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

let staticStylesInjected = false;
const injectStaticStyles = () => {
  if (staticStylesInjected || typeof document === 'undefined') return;
  if (document.getElementById('india-map-static-styles')) {
    staticStylesInjected = true;
    return;
  }
  const tag = document.createElement('style');
  tag.id = 'india-map-static-styles';
  tag.textContent = INDIA_MAP_STATIC_STYLES;
  document.head.appendChild(tag);
  staticStylesInjected = true;
};

const RawMapSvg = React.memo(() => (
  <div
    className="im-svg-wrap"
    dangerouslySetInnerHTML={{ __html: indiaMapSvgRaw }}
  />
));

const DEBUG_MODE = false;

const LABEL_POSITIONS = {
  "INJK": { "x": -265, "y": 27 },
  "INLA": { "x": -178, "y": -126 },
  "INHP": { "x": 344, "y": -21 },
  "INPB": { "x": -276, "y": 88 },
  "INHR": { "x": -137, "y": 183 },
  "INRJ": { "x": -158, "y": 273 },
  "INUP": { "x": 444, "y": 138 },
  "INUT": { "x": 399, "y": 63 },
  "INBR": { "x": 475, "y": 200 },
  "INJH": { "x": 993, "y": 473 },
  "INWB": { "x": 1032, "y": 353 },
  "INAS": { "x": 1034, "y": 311 },
  "INAR": { "x": 787, "y": 63 },
  "INNL": { "x": 877, "y": 223 },
  "INMN": { "x": 1049, "y": 403 },
  "INML": { "x": 836, "y": 152 },
  "INMZ": { "x": 744, "y": 512 },
  "INTR": { "x": 712, "y": 566 },
  "INSK": { "x": 551, "y": 261 },
  "INMP": { "x": -32, "y": 358 },
  "INGJ": { "x": -141, "y": 419 },
  "INMH": { "x": -9, "y": 538 },
  "INCT": { "x": 730, "y": 612 },
  "INOR": { "x": 554, "y": 637 },
  "INGA": { "x": -34, "y": 614 },
  "INKA": { "x": -56, "y": 715 },
  "INTG": { "x": 564, "y": 695 },
  "INAP": { "x": 576, "y": 746 },
  "INKL": { "x": -160, "y": 804 },
  "INTN": { "x": 471, "y": 836 }
};

const IndiaMapGame = () => {
  const navigate = useNavigate();
  const { addScore, setGameState } = useStore();

  const [targetState, setTargetState] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [wrongState, setWrongState] = useState(null);
  const [pulseState, setPulseState] = useState(null); // brief glow right after a correct click
  const [foundStates, setFoundStates] = useState(DEBUG_MODE ? PLAYABLE_STATES : []); // permanent — accumulates over the game

  const [playCorrect] = useSound(correctSfx);
  const [playWrong] = useSound(wrongSfx);
  const [playWin] = useSound(winSfx);

  const mapContainerRef = useRef(null);
  const foundIdsRef = useRef(new Set());

  useEffect(() => {
    injectStaticStyles();
    pickNewState([]);
  }, []);

  const pickNewState = (currentFound) => {
    const found = currentFound || foundStates;
    const foundIds = new Set(found.map((s) => s.id));
    const pool = PLAYABLE_STATES.filter((s) => !foundIds.has(s.id));
    const source = pool.length > 0 ? pool : PLAYABLE_STATES;
    const random = source[Math.floor(Math.random() * source.length)];
    setTargetState(random);
    setWrongState(null);
    setShowConfetti(false);
  };

  // The overall map's coordinate frame, used to decide which direction
  // (toward which corner) each state's leader line should fan out.
  const getMapBounds = (svg) => {
    const viewBoxAttr = svg.getAttribute('viewBox');
    if (viewBoxAttr) {
      const parts = viewBoxAttr.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
        const [minX, minY, width, height] = parts;
        if (width > 0 && height > 0) return { minX, minY, width, height };
      }
    }
    try {
      const bbox = svg.getBBox();
      if (bbox.width > 0 && bbox.height > 0) {
        return { minX: bbox.x, minY: bbox.y, width: bbox.width, height: bbox.height };
      }
    } catch (err) {
      /* fall through to default below */
    }
    return { minX: 0, minY: 0, width: 1000, height: 1000 };
  };

  const findStatePath = (svg, id) => {
    if (typeof svg.getElementById === 'function') {
      const byId = svg.getElementById(id);
      if (byId) return byId;
    }
    try {
      return svg.querySelector(`[id="${id}"]`);
    } catch (err) {
      return null;
    }
  };

  // Draws a small dot at the state's own position, a diagonal line out to
  // open space, then a horizontal line ending in the state's name — a
  // classic map-callout label — and leaves it there permanently.
  const labelFoundState = (id, name) => {
    const container = mapContainerRef.current;
    if (!container) {
      console.warn('[IndiaMapGame] labelFoundState: map container not mounted yet');
      return;
    }
    const svg = container.querySelector('svg');
    if (!svg) {
      console.warn('[IndiaMapGame] labelFoundState: could not find <svg> inside map container');
      return;
    }
    if (svg.querySelector(`[data-label-for="${id}"]`)) return; // already labeled

    const path = findStatePath(svg, id);
    if (!path || typeof path.getBBox !== 'function') {
      console.warn(`[IndiaMapGame] labelFoundState: no path found for id "${id}" — check that PLAYABLE_STATES ids match the SVG's path ids exactly`);
      return;
    }

    let bbox;
    try {
      bbox = path.getBBox();
    } catch (err) {
      console.warn(`[IndiaMapGame] labelFoundState: getBBox() failed for "${id}"`, err);
      return;
    }
    if (!bbox || !bbox.width || !bbox.height) {
      console.warn(`[IndiaMapGame] labelFoundState: empty bounding box for "${id}"`);
      return;
    }

    const { minX, minY, width, height } = getMapBounds(svg);
    const cx = bbox.x + bbox.width / 2;
    const cy = bbox.y + bbox.height / 2;
    const centerX = minX + width / 2;
    
    const isLeft = cx < centerX;
    const dirX = isLeft ? -1 : 1;

    const fontSize = clamp(width * 0.048, 36, 66);
    const labelHeight = fontSize * 1.8;
    const padY = fontSize * 1.5;

    let finalX = cx + dirX * 100;
    let finalY = cy;
    if (LABEL_POSITIONS[id]) {
      finalX = LABEL_POSITIONS[id].x;
      finalY = LABEL_POSITIONS[id].y;
    }

    const LABEL_COLORS = ['#D8455A', '#2563EB', '#7C5EC2', '#E07A5F', '#2E9A54', '#C2185B', '#0F766E'];
    const colorIndex = document.querySelectorAll('.im-label-group').length % LABEL_COLORS.length;
    const strokeColor = LABEL_COLORS[colorIndex];

    const ns = 'http://www.w3.org/2000/svg';

    const group = document.createElementNS(ns, 'g');
    group.setAttribute('data-label-for', id);
    group.setAttribute('class', 'im-label-group');

    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', cx.toFixed(1));
    dot.setAttribute('cy', cy.toFixed(1));
    dot.setAttribute('r', (fontSize * 0.24).toFixed(1));
    dot.setAttribute('fill', strokeColor);
    dot.setAttribute('class', 'im-label-dot');

    const line = document.createElementNS(ns, 'polyline');
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', strokeColor);
    line.setAttribute('stroke-width', clamp(fontSize * 0.13, 1.5, 4).toFixed(2));
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('stroke-linejoin', 'round');
    line.setAttribute('class', 'im-label-line');

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('class', 'im-state-label');
    text.setAttribute('font-size', fontSize.toFixed(1));
    text.setAttribute('fill', strokeColor);
    text.style.fill = strokeColor;
    text.textContent = name;
    
    const updatePosition = (x, y) => {
      const isRight = x > cx;
      const anchor = isRight ? 'start' : 'end';
      const textOffsetX = isRight ? fontSize * 0.3 : -fontSize * 0.3;
      
      text.setAttribute('x', (x + textOffsetX).toFixed(1));
      text.setAttribute('y', y.toFixed(1));
      text.setAttribute('text-anchor', anchor);
      
      const horizSeg = fontSize * 1.5;
      const elbowX = isRight ? x - horizSeg : x + horizSeg;
      const elbowY = y;
      
      const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
      const lineLen = dist(cx, cy, elbowX, elbowY) + dist(elbowX, elbowY, x, y);
      
      line.setAttribute('points', `${cx.toFixed(1)},${cy.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`);
      line.style.setProperty('--line-len', lineLen.toFixed(1));
      line.setAttribute('stroke-dasharray', lineLen.toFixed(1));
    };

    updatePosition(finalX, finalY);

    group.appendChild(dot);
    group.appendChild(line);
    group.appendChild(text);
    svg.appendChild(group);
  };

  const handleMapClick = (e) => {
    const path = e.target.closest('path');
    if (!path || !path.id) return;

    const clickedState = PLAYABLE_STATES.find((s) => s.id === path.id);
    if (!clickedState) return;
    if (foundIdsRef.current.has(clickedState.id)) return; // already found, ignore
    if (!targetState) return;

    if (clickedState.id === targetState.id) {
      // Correct!
      foundIdsRef.current.add(clickedState.id);
      const updatedFound = [...foundStates, clickedState];
      setFoundStates(updatedFound);
      setPulseState(clickedState.id);
      setShowConfetti(true);
      if (addScore) addScore(100);

      const isWin = updatedFound.length === PLAYABLE_STATES.length;
      if (isWin) {
        playWin();
      } else {
        playCorrect();
      }

      labelFoundState(clickedState.id, clickedState.name);

      setTimeout(() => setPulseState(null), 1400);

      if (!isWin) {
        setTimeout(() => {
          pickNewState(updatedFound);
        }, 1800);
      } else {
        setTimeout(() => {
          setGameState('GAME_OVER');
        }, 3000);
      }
    } else {
      // Wrong!
      playWrong();
      setWrongState(clickedState.id);
      setTimeout(() => {
        setWrongState(null);
        pickNewState(foundStates);
      }, 500);
    }
  };

  const totalCount = PLAYABLE_STATES.length;
  const foundCount = foundStates.length;
  const progressPct = totalCount > 0 ? Math.round((foundCount / totalCount) * 100) : 0;

  const foundSelector = foundStates.map((s) => `#${s.id}`).join(', ');

  useEffect(() => {
    // Ensure all found states have their labels drawn, just in case the DOM was wiped
    foundStates.forEach(state => {
      labelFoundState(state.id, state.name);
    });
  }, [foundStates]);

  return (
    <div className="im-root">
      {/* Decorative floating shapes */}
      <div className="im-drift" aria-hidden="true">
        <span className="im-drift-item im-star" style={{ left: '6%', top: '12%', animationDelay: '0s', color: '#FFC633' }}>★</span>
        <span className="im-drift-item im-star" style={{ left: '92%', top: '20%', animationDelay: '1.4s', color: '#FF6B6B' }}>✦</span>
        <span className="im-drift-item im-star" style={{ left: '88%', top: '70%', animationDelay: '0.8s', color: '#2BC8B7' }}>✧</span>
        <span className="im-drift-item im-star" style={{ left: '4%', top: '75%', animationDelay: '2s', color: '#8B5CF6' }}>★</span>
      </div>

      {/* Progress pill */}
      <div className="im-progress-pill">
        <Sparkles size={18} className="im-progress-icon" />
        <span>Found {foundCount} / {totalCount}</span>
        <div className="im-progress-track">
          <div className="im-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50">
          <Confetti
            recycle={false}
            numberOfPieces={220}
            gravity={0.28}
            colors={['#FFC633', '#FF6B6B', '#2BC8B7', '#8B5CF6', '#5FD98A']}
            width={window.innerWidth}
            height={window.innerHeight}
          />
        </div>
      )}

      {/* Question row */}
      <div className="im-question-row">
        <div className="ms-card im-question-card ms-pop-in">
          <MapPin size={22} className="im-question-pin" />
          <h2 className="im-question-text font-display">
            Where is <span className="im-question-highlight">{targetState?.name}</span>?
          </h2>
        </div>
      </div>

      {/* Map Container */}
      <div className="im-map-frame ms-card">
        <div className="ms-tape ms-tape-left" />
        <div className="ms-tape ms-tape-right" />
        <div
          ref={mapContainerRef}
          className="im-map-interactive india-map-interactive"
          onClick={handleMapClick}
        >
          <RawMapSvg />
        </div>
      </div>
      
      {DEBUG_MODE && (
        <button
          onClick={() => {
            const data = JSON.stringify(window.__imPositions || {}, null, 2);
            navigator.clipboard.writeText(data);
            alert("Copied positions to clipboard!");
          }}
          className="ms-btn ms-btn-secondary"
          style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 100 }}
        >
          Copy JSON
        </button>
      )}

      {/* Only the truly dynamic, per-id color rules live here — everything
          else (layout, label animations) is injected once in <head>, see
          injectStaticStyles() above. This block is intentionally tiny so
          re-rendering it can't restart unrelated animations. */}
      <style>{`
        ${foundSelector ? `
          .india-map-interactive ${foundSelector} {
            fill: #5FD98A !important;
            stroke: #2E9A54 !important;
            stroke-width: 2.5px !important;
          }
        ` : ''}

        ${pulseState ? `
          .india-map-interactive #${pulseState} {
            filter: drop-shadow(0 0 10px rgba(63, 199, 186, 0.75));
            animation: im-pop-scale 0.7s ease-out;
            transform-box: fill-box;
            transform-origin: center;
          }
        ` : ''}

        ${wrongState ? `
          .india-map-interactive #${wrongState} {
            fill: #FF6B6B !important;
            stroke: #E84C4C !important;
            animation: im-shake 0.5s ease-in-out;
            transform-box: fill-box;
            transform-origin: center;
          }
        ` : ''}
      `}</style>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Static styles — injected once into <head> on mount, never rewritten.
// Keeping these out of the component's re-rendered <style> block is what
// stops the label animations from restarting (and staying invisible).
// ---------------------------------------------------------------------------
const INDIA_MAP_STATIC_STYLES = `
  .im-root {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-height: 100vh;
    position: relative;
    overflow: hidden;
    padding: 28px 16px 48px;
    font-family: 'Nunito', sans-serif;
    background: linear-gradient(180deg, #CDEBFF 0%, #EAF6FF 45%, #FFF3D6 100%);
  }

  .im-drift { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
  .im-drift-item { position: absolute; font-size: 26px; opacity: 0.5; animation: im-float 7s ease-in-out infinite; }

  @keyframes im-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-16px); }
  }

  .im-progress-pill {
    position: absolute;
    top: 100px;
    right: 32px;
    z-index: 50;
    background: #ffffff;
    border-radius: 999px;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    color: #3D3752;
    border: 3px solid #2BC8B7;
    box-shadow: 0 5px 0 rgba(61,55,82,0.12), 0 8px 16px rgba(61,55,82,0.10);
  }
  .im-progress-icon { color: #FFC633; }
  .im-progress-track {
    width: 80px;
    height: 8px;
    border-radius: 999px;
    background: #E7F7F5;
    overflow: hidden;
  }
  .im-progress-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #5FD98A, #2BC8B7);
    transition: width 0.5s ease;
  }

  .im-question-row {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin-top: 64px;
    margin-bottom: 18px;
    flex-wrap: wrap;
  }
  .im-question-card {
    padding: 18px 32px;
    border-radius: 2rem;
    border: 4px solid #FFC633;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: center;
  }
  .im-question-pin { color: #FF6B6B; flex-shrink: 0; }
  .im-question-text {
    font-size: clamp(22px, 3vw, 34px);
    color: #3D3752;
    margin: 0;
  }
  .im-question-highlight { color: #8B5CF6; font-weight: 800; }

  .im-map-frame {
    position: relative;
    z-index: 5;
    padding: 20px;
    border-radius: 2.2rem;
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(4px);
    width: min(96vw, 1100px);
  }
  .im-map-interactive {
    width: 100%;
    height: min(78vh, 820px);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .im-svg-wrap { width: 100%; height: 100%; }
  .im-svg-wrap svg { width: 100%; height: 100%; overflow: visible; }

  .india-map-interactive .cls-1 {
    fill: #FFF9EE !important;
    stroke: #94BBE9 !important;
    stroke-width: 1.5px !important;
    transition: fill 0.3s ease, stroke 0.3s ease;
  }
  .india-map-interactive .cls-2 {
    stroke: #303030;
    fill: none !important;
    pointer-events: none;
  }
  .india-map-interactive #features path:hover {
    fill: #FFE3A6 !important;
    stroke: #FFC633 !important;
  }

  /* Leader-line labels for found states */
  .im-label-dot {
    animation: im-dot-pop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    transform-box: fill-box;
    transform-origin: center;
  }
  .im-label-line {
    stroke-dashoffset: 0;
    animation: im-line-draw 0.5s ease-out both;
    animation-delay: 0.15s;
  }
  .im-state-label {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 800;
    paint-order: stroke;
    stroke: #ffffff;
    stroke-width: 3px;
    stroke-linejoin: round;
    pointer-events: none;
    animation: im-label-pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    animation-delay: 0.55s;
  }

  @keyframes im-shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
  }
  @keyframes im-pop-scale {
    0% { transform: scale(1); }
    40% { transform: scale(1.12); }
    100% { transform: scale(1); }
  }
  @keyframes im-dot-pop {
    from { transform: scale(0); }
    to { transform: scale(1); }
  }
  @keyframes im-line-draw {
    from { stroke-dashoffset: var(--line-len); }
    to { stroke-dashoffset: 0; }
  }
  @keyframes im-label-pop {
    0% { opacity: 0; transform: scale(0.4); }
    100% { opacity: 1; transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .im-drift-item, .im-label-dot, .im-label-line, .im-state-label { animation: none !important; }
  }

  @media (max-width: 640px) {
    .im-question-row { margin-top: 84px; }
    .im-progress-pill { top: 88px; right: 12px; }
  }
`;

export default IndiaMapGame;