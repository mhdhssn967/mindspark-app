import React, { useState, useEffect, useRef, useCallback } from 'react';
import useStore from '../../store/useStore';
import Confetti from 'react-confetti';
import {
  Check, Home, RefreshCw, ArrowRight, PartyPopper,
  Flag, Calendar, MapPin, Languages, Music, Award, BookOpen,
} from 'lucide-react';
import useSound from 'use-sound';

import correctSfx from '../../assets/sounds/correct.mp3';
import wrongSfx from '../../assets/sounds/wrong.mp3';
import winSfx from '../../assets/sounds/win.mp3';

// ---------------------------------------------------------------------------
// MatchmakingGame
//
// How it plays now: instead of tapping a left item then a right item,
// students press-and-drag from a left item and pull a line across to the
// right item they think it matches, then let go. A correct drop leaves a
// permanent green connector line joining the two (drawn with the same
// "leader line" visual language as the map game); a wrong drop flashes a
// red line between the two for a moment and resets.
//
// Implementation notes:
// - `containerRef` points at the INNER board wrapper (not the outer
//   scrollable div). Because that inner wrapper scrolls together with its
//   children as one rigid block, every item's position *relative to it*
//   stays constant regardless of scroll offset — so line coordinates never
//   need to be recalculated on scroll, only on resize (via ResizeObserver).
// - Matched items are never removed or reordered, just visually dimmed —
//   this keeps every anchor point stable for the lifetime of the level.
// - All animation keyframes/classes are injected into <head> once (see
//   injectStaticStyles), never rewritten — avoids restarting CSS
//   animations on every re-render.
// ---------------------------------------------------------------------------

const MATCH_DATA = {
  'Freedom Fighters': [
    { left: 'Sarojini Naidu', right: "First woman President of the Indian National Congress; 'Nightingale of India'" },
    { left: 'Bhagat Singh', right: 'Took up arms against the British; hanged at age 23' },
    { left: 'Aruna Asaf Ali', right: "'Queen of the Quit India Movement'; the 'Grand Old Lady'" },
    { left: 'Sardar Vallabhbhai Patel', right: "United the Princely States into the Indian Union; 'Iron Man of India'" },
    { left: 'Subhash Chandra Bose', right: "Formed the Indian National Army; 'Netaji'" },
    { left: 'Bal Gangadhar Tilak', right: "'Swaraj is my birthright and I shall have it'; 'Lokmanya'" },
    { left: 'Gopal Krishna Gokhale', right: 'Guided Gandhiji into politics; founded the Servants of India Society' },
    { left: 'Khan Abdul Ghaffar Khan', right: "Followed Gandhiji's ideals; 'Frontier Gandhi'" },
  ],
  'Freedom Movements': [
    { left: 'Champaran Movement', right: '1917' },
    { left: 'Non-Cooperation Movement', right: '1920' },
    { left: 'Salt Satyagraha (Dandi March)', right: '1930' },
    { left: 'Quit India Movement', right: '1942' },
    { left: 'India declared Independent', right: '1947' },
    { left: 'Constitution of India came into effect', right: '1950' },
  ],
  'States & Capitals': [
    { left: 'Kerala', right: 'Thiruvananthapuram' },
    { left: 'Tamil Nadu', right: 'Chennai' },
    { left: 'Karnataka', right: 'Bengaluru' },
    { left: 'Telangana', right: 'Hyderabad' },
    { left: 'Maharashtra', right: 'Mumbai' },
    { left: 'Gujarat', right: 'Gandhinagar' },
    { left: 'Bihar', right: 'Patna' },
    { left: 'Madhya Pradesh', right: 'Bhopal' },
  ],
  'States & Languages': [
    { left: 'Kerala', right: 'Malayalam' },
    { left: 'Tamil Nadu', right: 'Tamil' },
    { left: 'Karnataka', right: 'Kannada' },
    { left: 'Andhra Pradesh', right: 'Telugu' },
    { left: 'Maharashtra', right: 'Marathi' },
    { left: 'Odisha', right: 'Odia' },
    { left: 'West Bengal', right: 'Bengali' },
    { left: 'Punjab', right: 'Punjabi' },
  ],
  'Classical Dance Forms': [
    { left: 'Mohiniyattam', right: 'Kerala' },
    { left: 'Bharatanatyam', right: 'Tamil Nadu' },
    { left: 'Kuchipudi', right: 'Andhra Pradesh' },
    { left: 'Kathak', right: 'Uttar Pradesh' },
    { left: 'Manipuri', right: 'Manipur' },
  ],
  'National Symbols': [
    { left: 'National Anthem', right: "'Jana Gana Mana' — written by Rabindranath Tagore" },
    { left: 'National Song', right: "'Vande Mataram' — written by Bankim Chandra Chatterjee" },
    { left: 'National Emblem', right: "Adapted from Emperor Ashoka's pillar at Sarnath" },
    { left: 'Ashoka Chakra', right: 'Has 24 spokes' },
    { left: "Constitution's chief architect", right: 'Dr. B.R. Ambedkar' },
  ],
  'Freedom-Struggle Terms': [
    { left: 'Satyagraha', right: 'Peaceful, nonviolent resistance' },
    { left: 'Swaraj', right: 'Self-rule' },
    { left: 'Freedom Struggle', right: "The organized protests for India's independence" },
    { left: 'Non-Cooperation', right: 'Refusing to cooperate with British rule and institutions' },
    { left: 'Quit India', right: 'The slogan/movement demanding the British leave India' },
    { left: 'Princely States', right: 'Regions ruled by kings that later joined the Indian Union' },
  ],
  Festivals: [
    { left: 'Diwali', right: 'Festival of lights, with diyas and rangoli' },
    { left: 'Eid-ul-Fitr', right: 'Celebrated after Ramadan with prayers and feasting' },
    { left: 'Christmas', right: 'Celebrated with decorated trees and gift-giving' },
    { left: 'Onam', right: "Kerala's harvest festival with flower carpets (pookalam)" },
    { left: 'Vishu', right: "Kerala New Year, celebrated with the 'Vishukkani' arrangement" },
  ],
};

const CATEGORY_META = [
  { name: 'Freedom Fighters', icon: Flag, color: '#FF6B6B' },
  { name: 'Freedom Movements', icon: Calendar, color: '#FFC633' },
  { name: 'States & Capitals', icon: MapPin, color: '#2BC8B7' },
  { name: 'States & Languages', icon: Languages, color: '#8B5CF6' },
  { name: 'Classical Dance Forms', icon: Music, color: '#FF9F43' },
  { name: 'National Symbols', icon: Award, color: '#5FD98A' },
  { name: 'Freedom-Struggle Terms', icon: BookOpen, color: '#3D9DF0' },
  { name: 'Festivals', icon: PartyPopper, color: '#E966C4' },
];
const CATEGORIES = CATEGORY_META.map((c) => c.name);

let staticStylesInjected = false;
const injectStaticStyles = () => {
  if (staticStylesInjected || typeof document === 'undefined') return;
  if (document.getElementById('matchmaking-static-styles')) {
    staticStylesInjected = true;
    return;
  }
  const tag = document.createElement('style');
  tag.id = 'matchmaking-static-styles';
  tag.textContent = MATCHMAKING_STYLES;
  document.head.appendChild(tag);
  staticStylesInjected = true;
};

const MatchmakingGame = () => {
  const { setGameState, addScore } = useStore();
  const [phase, setPhase] = useState('CATEGORY_SELECTION'); // CATEGORY_SELECTION, PLAYING, LEVEL_COMPLETE, ALL_COMPLETE
  const [playMode, setPlayMode] = useState(null); // 'SINGLE' or 'ALL'

  const [categoryQueue, setCategoryQueue] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);

  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState(new Set());

  // Drag state
  const [dragId, setDragId] = useState(null);
  const [dragPos, setDragPos] = useState(null); // {x,y} relative to containerRef
  const [hoverRightId, setHoverRightId] = useState(null);
  const [wrongFlash, setWrongFlash] = useState(null); // { leftId, rightId }
  const [shakeId, setShakeId] = useState(null); // which box(es) shake — shared for both sides via id match
  const [justMatchedId, setJustMatchedId] = useState(null); // animates popping
  
  const [confettiActive, setConfettiActive] = useState(false);

  const [, forceTick] = useState(0);

  const containerRef = useRef(null);
  const leftRefs = useRef({});
  const rightRefs = useRef({});

  const [playCorrect] = useSound(correctSfx);
  const [playWrong] = useSound(wrongSfx);
  const [playWin] = useSound(winSfx);

  useEffect(() => {
    injectStaticStyles();
  }, []);

  // Recompute line positions whenever the board's size changes.
  useEffect(() => {
    if (!containerRef.current || phase !== 'PLAYING') return;
    const ro = new ResizeObserver(() => forceTick((t) => t + 1));
    ro.observe(containerRef.current);
    window.addEventListener('resize', () => forceTick((t) => t + 1));
    return () => ro.disconnect();
  }, [phase, currentCategory]);

  const initLevel = (category) => {
    setCurrentCategory(category);
    const items = MATCH_DATA[category];
    const lefts = items.map((i) => ({ id: i.left, text: i.left })).sort(() => Math.random() - 0.5);
    const rights = items.map((i) => ({ id: i.left, text: i.right })).sort(() => Math.random() - 0.5);

    setLeftItems(lefts);
    setRightItems(rights);
    setMatchedPairs(new Set());
    setDragId(null);
    setDragPos(null);
    setWrongFlash(null);
    leftRefs.current = {};
    rightRefs.current = {};
    setPhase('PLAYING');
  };

  const handleCategorySelect = (cat) => {
    if (cat === 'ALL') {
      setPlayMode('ALL');
      const shuffled = [...CATEGORIES].sort(() => Math.random() - 0.5);
      const first = shuffled.shift();
      setCategoryQueue(shuffled);
      initLevel(first);
    } else {
      setPlayMode('SINGLE');
      setCategoryQueue([]);
      initLevel(cat);
    }
  };

  const handleNextLevel = () => {
    if (categoryQueue.length > 0) {
      const nextQueue = [...categoryQueue];
      const nextCat = nextQueue.shift();
      setCategoryQueue(nextQueue);
      initLevel(nextCat);
    } else {
      setPhase('ALL_COMPLETE');
    }
  };

  // ---- Anchor / coordinate helpers ----
  const getAnchor = (el, side) => {
    const container = containerRef.current;
    if (!el || !container) return { x: 0, y: 0 };
    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const x = side === 'right' ? elRect.right - containerRect.left : elRect.left - containerRect.left;
    const y = elRect.top + elRect.height / 2 - containerRect.top;
    return { x, y };
  };

  const getPointerPos = (e) => {
    const container = containerRef.current;
    if (!container) return { x: 0, y: 0 };
    const rect = container.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  // ---- Drag lifecycle ----
  const handlePointerDownLeft = (e, id) => {
    if (matchedPairs.has(id) || dragId) return;
    e.preventDefault();
    setDragId(id);
    setDragPos(getPointerPos(e));
  };

  useEffect(() => {
    if (!dragId) return;

    const handleMove = (e) => {
      const pos = getPointerPos(e);
      setDragPos(pos);
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const rightEl = target && target.closest('[data-right-id]');
      setHoverRightId(rightEl ? rightEl.getAttribute('data-right-id') : null);
    };

    const handleUp = (e) => {
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const rightEl = target && target.closest('[data-right-id]');
      const rightId = rightEl ? rightEl.getAttribute('data-right-id') : null;
      finishDrag(dragId, rightId);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragId]);

  const finishDrag = (leftId, rightId) => {
    setDragId(null);
    setDragPos(null);
    setHoverRightId(null);
    if (!rightId || matchedPairs.has(rightId)) return;

    if (rightId === leftId) {
      playCorrect();
      addScore(50);
      const newMatched = new Set(matchedPairs).add(leftId);
      setMatchedPairs(newMatched);
      
      setJustMatchedId(leftId);
      setConfettiActive(true);
      setTimeout(() => {
        setJustMatchedId(null);
        setConfettiActive(false);
      }, 1500);

      if (newMatched.size === leftItems.length) {
        playWin();
        setTimeout(() => {
          if (playMode === 'ALL' && categoryQueue.length > 0) {
            setPhase('LEVEL_COMPLETE');
          } else {
            setPhase('ALL_COMPLETE');
          }
        }, 900);
      }
    } else {
      playWrong();
      setWrongFlash({ leftId, rightId });
      setShakeId(leftId);
      setTimeout(() => {
        setWrongFlash(null);
        setShakeId(null);
      }, 500);
    }
  };

  // ---- Views ----

  if (phase === 'CATEGORY_SELECTION') {
    return (
      <div className="mm-root">
        <div className="mm-select-card ms-card ms-pop-in">
          <h1 className="mm-title font-display">Matchmaking Challenge</h1>
          <p className="mm-subtitle">Pick a category, or play through all of them</p>

          <button onClick={() => handleCategorySelect('ALL')} className="mm-play-all-btn">
            <RefreshCw size={26} className="mm-spin" strokeWidth={2.5} />
            <span>Play All Categories</span>
          </button>

          <div className="mm-category-grid">
            {CATEGORY_META.map(({ name, icon: Icon, color }) => (
              <button
                key={name}
                onClick={() => handleCategorySelect(name)}
                className="mm-category-card"
                style={{ '--cat-color': color }}
              >
                <Icon size={26} className="mm-category-icon" />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'LEVEL_COMPLETE' || phase === 'ALL_COMPLETE') {
    return (
      <div className="mm-root">
        <Confetti
          recycle={false}
          numberOfPieces={220}
          gravity={0.28}
          colors={['#FFC633', '#FF6B6B', '#2BC8B7', '#8B5CF6', '#5FD98A']}
          width={window.innerWidth}
          height={window.innerHeight}
        />
        <div className="mm-complete-card ms-card ms-pop-in">
          <PartyPopper size={64} className="mm-complete-icon" strokeWidth={2} />
          <h1 className="mm-title font-display">
            {phase === 'ALL_COMPLETE' ? 'Master Matcher!' : 'Level Complete!'}
          </h1>
          <p className="mm-subtitle">
            {phase === 'ALL_COMPLETE'
              ? "You've matched your way through the whole challenge!"
              : 'Great job! Get ready for the next category.'}
          </p>

          <div className="mm-btn-row">
            <button onClick={() => setGameState('MENU')} className="mm-btn mm-btn-coral">
              <Home size={22} strokeWidth={2.5} />
              <span>Menu</span>
            </button>

            {phase === 'LEVEL_COMPLETE' && (
              <button onClick={handleNextLevel} className="mm-btn mm-btn-mint">
                <span>Next Level</span>
                <ArrowRight size={22} strokeWidth={2.5} />
              </button>
            )}

            {phase === 'ALL_COMPLETE' && (
              <button onClick={() => setPhase('CATEGORY_SELECTION')} className="mm-btn mm-btn-sun">
                <RefreshCw size={22} strokeWidth={2.5} />
                <span>Play Again</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // PLAYING
  const matchedCount = matchedPairs.size;
  const totalCount = leftItems.length;

  return (
    <div className="mm-root">
      <div className="mm-play-card ms-card">
        <div className="mm-play-header">
          <h2 className="mm-category-label font-display">
            <span>{currentCategory}</span>
          </h2>
          <div className="mm-header-pills">
            <div className="mm-pill mm-pill-progress">
              {matchedCount} / {totalCount} matched
            </div>
            {playMode === 'ALL' && (
              <div className="mm-pill mm-pill-level">
                Category {CATEGORIES.length - categoryQueue.length} / {CATEGORIES.length}
              </div>
            )}
          </div>
        </div>

        <p className="mm-instructions">Drag from a term on the left to its match on the right</p>

        <div className="mm-board-scroll">
          <div ref={containerRef} className="mm-board">
            
            {/* Tiny Burst Confetti per match */}
            {confettiActive && (
              <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
                <Confetti
                  recycle={false}
                  numberOfPieces={60}
                  gravity={0.5}
                  initialVelocityY={15}
                  colors={['#FFC633', '#FF6B6B', '#2BC8B7', '#8B5CF6', '#5FD98A']}
                  width={containerRef.current?.offsetWidth || window.innerWidth}
                  height={containerRef.current?.offsetHeight || window.innerHeight}
                />
              </div>
            )}

            <svg className="mm-line-svg">
              {/* Permanent lines for matched pairs */}
              {[...matchedPairs].map((id) => {
                const a = getAnchor(leftRefs.current[id], 'right');
                const b = getAnchor(rightRefs.current[id], 'left');
                return (
                  <g key={`line-${id}`} className="mm-line-group mm-line-correct">
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                    <circle cx={a.x} cy={a.y} r="6" />
                    <circle cx={b.x} cy={b.y} r="6" />
                  </g>
                );
              })}

              {/* Live drag line */}
              {dragId && dragPos && (
                <g className="mm-line-group mm-line-live">
                  <line
                    x1={getAnchor(leftRefs.current[dragId], 'right').x}
                    y1={getAnchor(leftRefs.current[dragId], 'right').y}
                    x2={dragPos.x}
                    y2={dragPos.y}
                  />
                  <circle
                    cx={getAnchor(leftRefs.current[dragId], 'right').x}
                    cy={getAnchor(leftRefs.current[dragId], 'right').y}
                    r="6"
                  />
                  <circle cx={dragPos.x} cy={dragPos.y} r="8" className="mm-drag-tip" />
                </g>
              )}

              {/* Brief wrong-attempt flash */}
              {wrongFlash && leftRefs.current[wrongFlash.leftId] && rightRefs.current[wrongFlash.rightId] && (
                <g className="mm-line-group mm-line-wrong">
                  <line
                    x1={getAnchor(leftRefs.current[wrongFlash.leftId], 'right').x}
                    y1={getAnchor(leftRefs.current[wrongFlash.leftId], 'right').y}
                    x2={getAnchor(rightRefs.current[wrongFlash.rightId], 'left').x}
                    y2={getAnchor(rightRefs.current[wrongFlash.rightId], 'left').y}
                  />
                </g>
              )}
            </svg>

            <div className="mm-columns">
              <div className="mm-column">
                {leftItems.map((item) => {
                  const isMatched = matchedPairs.has(item.id);
                  const isDragging = dragId === item.id;
                  const isShaking = shakeId === item.id;
                  return (
                    <div
                      key={`left-${item.id}`}
                      ref={(el) => { leftRefs.current[item.id] = el; }}
                      onPointerDown={(e) => handlePointerDownLeft(e, item.id)}
                      className={[
                        'mm-item mm-item-left',
                        isMatched ? 'mm-item-matched' : '',
                        isDragging ? 'mm-item-dragging' : '',
                        isShaking ? 'mm-item-shake' : '',
                        justMatchedId === item.id ? 'mm-item-just-matched' : ''
                      ].join(' ')}
                      style={{ touchAction: 'none' }}
                    >
                      {isMatched && <Check size={18} className="mm-item-check" />}
                      <span>{item.text}</span>
                      {!isMatched && <span className="mm-connector-dot" />}
                    </div>
                  );
                })}
              </div>

              <div className="mm-column">
                {rightItems.map((item) => {
                  const isMatched = matchedPairs.has(item.id);
                  const isHovered = hoverRightId === item.id && dragId;
                  const isShaking = wrongFlash && wrongFlash.rightId === item.id;
                  return (
                    <div
                      key={`right-${item.id}-${item.text.slice(0, 6)}`}
                      ref={(el) => { rightRefs.current[item.id] = el; }}
                      data-right-id={item.id}
                      className={[
                        'mm-item mm-item-right',
                        isMatched ? 'mm-item-matched' : '',
                        isHovered ? 'mm-item-hovered' : '',
                        isShaking ? 'mm-item-shake' : '',
                        justMatchedId === item.id ? 'mm-item-just-matched' : ''
                      ].join(' ')}
                    >
                      {isMatched && <Check size={18} className="mm-item-check" />}
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MATCHMAKING_STYLES = `
  .mm-root {
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    font-family: 'Nunito', sans-serif;
    background: linear-gradient(180deg, #CDEBFF 0%, #EAF6FF 45%, #FFF3D6 100%);
  }

  .mm-title { font-size: clamp(26px, 3.4vw, 40px); color: #3D3752; margin: 0 0 6px; text-align: center; }
  .mm-subtitle { font-size: 17px; color: #6B647F; font-weight: 700; text-align: center; margin: 0 0 20px; }

  /* Category selection */
  .mm-select-card {
    width: min(94vw, 880px);
    padding: 40px 36px;
    border-radius: 2.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .mm-play-all-btn {
    width: 100%;
    background: linear-gradient(135deg, #9B7EDE, #7C5EC2);
    color: #fff;
    border: none;
    border-radius: 1.4rem;
    padding: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    font-size: 22px;
    cursor: pointer;
    box-shadow: 0 7px 0 #6D4AA8;
    transition: transform 0.12s ease;
    margin-bottom: 18px;
  }
  .mm-play-all-btn:hover { transform: translateY(-2px); }
  .mm-play-all-btn:active { transform: translateY(3px); box-shadow: 0 3px 0 #6D4AA8; }
  .mm-spin { animation: mm-spin 3s linear infinite; }

  .mm-category-grid {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 24px;
  }
  .mm-category-card {
    background: #ffffff;
    border: 3px solid var(--cat-color, #FFC633);
    border-radius: 1.2rem;
    padding: 16px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    font-size: 16px;
    color: #3D3752;
    text-align: center;
    cursor: pointer;
    box-shadow: 0 5px 0 rgba(61,55,82,0.10);
    transition: transform 0.12s ease;
  }
  .mm-category-card:hover { transform: translateY(-3px); }
  .mm-category-card:active { transform: translateY(2px); }
  .mm-category-icon { color: var(--cat-color, #FFC633); }

  /* Completion screens */
  .mm-complete-card {
    width: min(92vw, 560px);
    padding: 44px 36px;
    border-radius: 2.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .mm-complete-icon { color: #FF6B6B; margin-bottom: 8px; animation: mm-pulse 1.4s ease-in-out infinite; }
  .mm-btn-row { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; margin-top: 10px; }
  .mm-btn {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    font-size: 18px;
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 14px 26px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: transform 0.12s ease;
  }
  .mm-btn:hover { transform: translateY(-2px); }
  .mm-btn:active { transform: translateY(2px); }
  .mm-btn-coral { background: linear-gradient(135deg, #FF9F43, #FF6B6B); box-shadow: 0 6px 0 #D8455A; }
  .mm-btn-mint { background: linear-gradient(135deg, #4FD9C7, #2BC8B7); box-shadow: 0 6px 0 #1C9A8D; }
  .mm-btn-sun { background: linear-gradient(135deg, #FFD873, #FFC633); color: #3D3752; box-shadow: 0 6px 0 #D69600; }

  /* Playing board */
  .mm-play-card {
    width: min(96vw, 1100px);
    padding: 22px 26px 28px;
    border-radius: 2.2rem;
    display: flex;
    flex-direction: column;
  }
  .mm-play-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 4px;
  }
  .mm-category-label { font-size: clamp(20px, 2.6vw, 28px); color: #3D3752; margin: 0; }
  .mm-category-label span { color: #8B5CF6; }
  .mm-header-pills { display: flex; gap: 10px; flex-wrap: wrap; }
  .mm-pill {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    font-size: 14px;
    padding: 7px 16px;
    border-radius: 999px;
    color: #3D3752;
  }
  .mm-pill-progress { background: #E3FBEC; border: 2px solid #5FD98A; }
  .mm-pill-level { background: #FFE1EC; border: 2px solid #E966C4; }

  .mm-instructions {
    font-size: 15px;
    font-weight: 700;
    color: #6B647F;
    margin: 4px 0 14px;
  }

  .mm-board-scroll {
    max-height: 62vh;
    overflow-y: auto;
    border-radius: 1.4rem;
    background: rgba(255,255,255,0.5);
    padding: 6px;
  }
  .mm-board { position: relative; }
  .mm-line-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
  }
  .mm-line-group line {
    stroke-width: 3.5;
    stroke-linecap: round;
  }
  .mm-line-correct line { stroke: #2E9A54; }
  .mm-line-correct circle { fill: #2E9A54; }
  .mm-line-live line { stroke: #8B5CF6; stroke-dasharray: 2 8; }
  .mm-line-live circle { fill: #8B5CF6; }
  .mm-drag-tip { animation: mm-pulse-tip 0.6s ease-in-out infinite; }
  .mm-line-wrong line { stroke: #FF6B6B; stroke-width: 4; animation: mm-line-fade 0.5s ease-out both; }

  .mm-columns {
    position: relative;
    display: flex;
    gap: 120px;
    padding: 14px 10px;
  }
  .mm-column { flex: 1; display: flex; flex-direction: column; gap: 24px; min-width: 0; }

  .mm-item {
    position: relative;
    background: #ffffff;
    border: 3px solid #E2ECF7;
    border-radius: 1.2rem;
    padding: 16px 18px;
    font-family: 'Nunito', sans-serif;
    font-weight: 700;
    font-size: 15px;
    color: #3D3752;
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1.3;
    transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    user-select: none;
    box-shadow: 0 6px 0 #E2ECF7;
    margin-bottom: 6px;
  }
  .mm-item-left { cursor: grab; padding-right: 30px; }
  .mm-item-left:hover { transform: translateY(-2px); box-shadow: 0 8px 0 #E2ECF7; }
  .mm-item-left:active { cursor: grabbing; transform: translateY(4px); box-shadow: 0 2px 0 #E2ECF7; }
  
  .mm-item-dragging { 
    border-color: #8B5CF6; 
    background: #F5F0FF; 
    transform: scale(1.03) translateY(-4px) !important; 
    box-shadow: 0 10px 0 #8B5CF6 !important;
    z-index: 5; 
  }
  .mm-item-hovered { 
    border-color: #8B5CF6; 
    background: #F5F0FF; 
    transform: translateY(-2px);
    box-shadow: 0 8px 0 #8B5CF6;
  }
  .mm-item-matched { 
    background: #F0FBF4; 
    border-color: #5FD98A; 
    color: #2E9A54; 
    opacity: 0.8; 
    box-shadow: 0 3px 0 #5FD98A;
    transform: translateY(3px);
  }
  .mm-item-just-matched {
    animation: mm-pop-bounce 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    background: #E3FBEC !important;
    border-color: #2E9A54 !important;
    box-shadow: 0 0 20px rgba(46,154,84,0.6), 0 6px 0 #2E9A54 !important;
    z-index: 10;
  }
  .mm-item-check { color: #2E9A54; flex-shrink: 0; }
  .mm-item-shake { animation: mm-shake 0.45s ease-in-out; border-color: #FF6B6B !important; box-shadow: 0 6px 0 #FF6B6B !important; }

  .mm-connector-dot {
    position: absolute;
    right: -8px;
    top: 50%;
    transform: translateY(-50%);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #8B5CF6;
    border: 3px solid #ffffff;
    box-shadow: 0 0 0 2px #8B5CF6;
  }

  @keyframes mm-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes mm-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
  @keyframes mm-pulse-tip { 0%, 100% { r: 8; opacity: 1; } 50% { r: 11; opacity: 0.7; } }
  @keyframes mm-shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-8px); }
    40%, 80% { transform: translateX(8px); }
  }
  @keyframes mm-pop-bounce {
    0% { transform: scale(1) translateY(3px); }
    50% { transform: scale(1.08) translateY(-4px); }
    100% { transform: scale(1) translateY(3px); }
  }
  @keyframes mm-line-fade {
    0% { opacity: 1; }
    100% { opacity: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .mm-spin, .mm-complete-icon, .mm-drag-tip, .mm-item-shake { animation: none !important; }
  }

  @media (max-width: 720px) {
    .mm-columns { flex-direction: column; gap: 24px; }
  }
`;

export default MatchmakingGame;