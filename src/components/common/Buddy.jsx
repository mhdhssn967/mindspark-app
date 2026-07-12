import React, { useEffect } from 'react';

// ---------------------------------------------------------------------------
// <Buddy /> — reusable mascot character
//
// A round, curly-haired character that blinks, smiles, and sways gently.
// Drop it anywhere: menus, loading states, empty states, celebration screens.
//
// Props:
//   mood      "idle" | "alert" | "cheer"   — controls the animation energy
//               idle  = slow gentle bob (default)
//               alert = quicker bob, good for "waiting on you" moments
//               cheer = big excited bounce, good for success/completion
//   size      number (px) — width of the character, height scales to match
//   bodyColor string — main body fill color (default purple, "#7B68F0")
//   cheekColor string — cheek color (default orange, "#FF8A50")
//   hairColor  string — hair stroke color (default near-black, "#2E2340")
//   className  string — extra class names on the wrapper div
//   style      object — extra inline styles on the wrapper div
// ---------------------------------------------------------------------------

let stylesInjected = false;
const injectBuddyStyles = () => {
  if (stylesInjected || typeof document === 'undefined') return;
  if (document.getElementById('buddy-mascot-styles')) {
    stylesInjected = true;
    return;
  }
  const styleTag = document.createElement('style');
  styleTag.id = 'buddy-mascot-styles';
  styleTag.textContent = BUDDY_STYLES;
  document.head.appendChild(styleTag);
  stylesInjected = true;
};

const Buddy = ({
  mood = 'idle',
  size = 150,
  bodyColor = '#7B68F0',
  cheekColor = '#FF8A50',
  hairColor = '#2E2340',
  className = '',
  style = {},
}) => {
  useEffect(() => {
    injectBuddyStyles();
  }, []);

  const bounceClass =
    mood === 'cheer' ? 'buddy-cheer' : mood === 'alert' ? 'buddy-alert' : 'buddy-idle';

  // A slightly darker shade of the body color for the legs, so custom
  // colors still look shaded/cohesive without needing a second prop.
  const legColor = shadeColor(bodyColor, -12);

  return (
    <div
      className={`buddy-mascot ${bounceClass} ${className}`}
      style={{ width: size, height: size * 1.28, ...style }}
    >
      <svg viewBox="0 0 220 280" width="100%" height="100%">
        {/* ground shadow */}
        <ellipse cx="110" cy="266" rx="52" ry="9" fill="#3D3752" opacity="0.14" />

        {/* legs */}
        <g className="buddy-leg buddy-leg-left">
          <path
            d="M92 172 L82 246 L58 250 Q54 250 55 244 L60 240 L78 236 L86 172 Z"
            fill={legColor}
          />
        </g>
        <g className="buddy-leg buddy-leg-right">
          <path
            d="M128 172 L140 246 L164 250 Q168 250 167 244 L162 240 L144 236 L134 172 Z"
            fill={legColor}
          />
        </g>

        {/* body */}
        <circle cx="110" cy="118" r="88" fill={bodyColor} />

        {/* freckle dots */}
        <circle cx="46" cy="96" r="4.5" fill={hairColor} opacity="0.75" />
        <circle cx="176" cy="100" r="4.5" fill={hairColor} opacity="0.75" />
        <circle cx="58" cy="150" r="4" fill={hairColor} opacity="0.75" />
        <circle cx="164" cy="152" r="4" fill={hairColor} opacity="0.75" />
        <circle cx="110" cy="180" r="4" fill={hairColor} opacity="0.75" />

        {/* curly hair */}
        <path
          d="M92 40 C86 28 96 18 104 24 C100 14 112 8 118 18 C126 10 138 16 134 28 C144 24 150 36 140 42 C148 48 142 60 130 56 C132 66 118 70 112 60 C108 68 96 66 96 56 C88 60 80 50 88 44 C82 42 84 34 92 40 Z"
          fill="none"
          stroke={hairColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* eyes: white lid + dark pupil + happy-crescent */}
        <g>
          <g className="buddy-eyelid">
            <ellipse cx="86" cy="112" rx="15" ry="13" fill="#FFFFFF" />
            <circle cx="90" cy="112" r="6" fill={hairColor} />
            <circle cx="92" cy="110" r="2" fill="#FFFFFF" />
          </g>
          <path
            d="M72 104 Q86 92 100 104"
            fill="none"
            stroke={hairColor}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
        <g>
          <g className="buddy-eyelid">
            <ellipse cx="134" cy="116" rx="15" ry="13" fill="#FFFFFF" />
            <circle cx="130" cy="116" r="6" fill={hairColor} />
            <circle cx="132" cy="114" r="2" fill="#FFFFFF" />
          </g>
          <path
            d="M120 108 Q134 96 148 108"
            fill="none"
            stroke={hairColor}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>

        {/* cheeks */}
        <circle cx="66" cy="140" r="11" fill={cheekColor} opacity="0.85" />
        <circle cx="154" cy="144" r="11" fill={cheekColor} opacity="0.85" />

        {/* smile */}
        <path
          className="buddy-smile"
          d="M78 138 Q110 168 142 138"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

// Small helper so a single `bodyColor` prop can still produce a nicely
// shaded leg color, without asking the caller for a second color prop.
function shadeColor(hex, percent) {
  try {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const r = Math.max(0, Math.min(255, (num >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amt));
    const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amt));
    return `#${(0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1)}`;
  } catch (e) {
    return hex;
  }
}

const BUDDY_STYLES = `
  .buddy-mascot { position: relative; margin: 0 auto; }
  .buddy-idle { animation: buddy-bob 3s ease-in-out infinite; }
  .buddy-alert { animation: buddy-bob 1.3s ease-in-out infinite; }
  .buddy-cheer { animation: buddy-cheer 0.9s ease-in-out infinite; }

  .buddy-eyelid {
    animation: buddy-blink 4.2s ease-in-out infinite;
    transform-origin: center;
    transform-box: fill-box;
  }
  .buddy-smile {
    animation: buddy-smile 3.4s ease-in-out infinite;
    transform-origin: center;
    transform-box: fill-box;
  }
  .buddy-leg { transform-box: fill-box; transform-origin: top center; }
  .buddy-leg-left { animation: buddy-leg-sway 2.4s ease-in-out infinite; }
  .buddy-leg-right { animation: buddy-leg-sway 2.4s ease-in-out infinite reverse; }

  @keyframes buddy-bob {
    0%, 100% { transform: translateY(0) rotate(-2deg); }
    50% { transform: translateY(-14px) rotate(2deg); }
  }
  @keyframes buddy-cheer {
    0%, 100% { transform: translateY(0) rotate(-6deg); }
    50% { transform: translateY(-22px) rotate(6deg); }
  }
  @keyframes buddy-blink {
    0%, 88%, 100% { transform: scaleY(1); }
    92% { transform: scaleY(0.1); }
  }
  @keyframes buddy-smile {
    0%, 100% { transform: scaleX(1) scaleY(1); }
    50% { transform: scaleX(1.06) scaleY(1.1); }
  }
  @keyframes buddy-leg-sway {
    0%, 100% { transform: rotate(-2.5deg); }
    50% { transform: rotate(2.5deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .buddy-idle, .buddy-alert, .buddy-cheer, .buddy-eyelid,
    .buddy-smile, .buddy-leg-left, .buddy-leg-right {
      animation: none !important;
    }
  }
`;

export default Buddy;