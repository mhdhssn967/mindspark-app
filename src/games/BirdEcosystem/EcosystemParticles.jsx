import React from 'react';
import './EcosystemParticles.css';

const EcosystemParticles = ({ isNightMode }) => {
  // Generate random particles (memoized so they don't jump on re-renders)
  const particles = React.useMemo(() => {
    const leaves = Array.from({ length: 15 }).map((_, i) => ({
      id: `leaf-${i}`,
      left: Math.random() * 100,
      animDuration: 15 + Math.random() * 20, // 15-35s
      animDelay: -(Math.random() * 35),
      size: 1 + Math.random() * 1.5, // 1% to 2.5% of container width
      opacity: 0.4 + Math.random() * 0.4,
    }));

    const motes = Array.from({ length: 40 }).map((_, i) => ({
      id: `mote-${i}`,
      left: Math.random() * 100,
      top: Math.random() * 100,
      animDuration: 8 + Math.random() * 12, // 8-20s
      animDelay: -(Math.random() * 20),
      size: 0.1 + Math.random() * 0.3, // 0.1% to 0.4%
      opacity: 0.1 + Math.random() * 0.5,
    }));

    return { leaves, motes };
  }, []);

  return (
    <div className="ecosystem-particles-container">
      {!isNightMode && particles.leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="ecosystem-leaf"
          style={{
            left: `${leaf.left}%`,
            width: `${leaf.size}%`,
            opacity: leaf.opacity,
            animationDuration: `${leaf.animDuration}s`,
            animationDelay: `${leaf.animDelay}s`,
          }}
        >
          {/* Simple leaf SVG */}
          <svg viewBox="0 0 24 24" fill="#556b2f" className="w-full h-full drop-shadow-md">
            <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
          </svg>
        </div>
      ))}

      {particles.motes.map((mote) => (
        <div
          key={mote.id}
          className={isNightMode ? "ecosystem-firefly" : "ecosystem-mote"}
          style={{
            left: `${mote.left}%`,
            top: `${mote.top}%`,
            width: isNightMode ? `${Math.max(mote.size, 0.3)}%` : `${mote.size}%`,
            opacity: isNightMode ? 1 : mote.opacity,
            animationDuration: isNightMode ? `${mote.animDuration * 2}s, ${1 + (mote.animDuration % 2)}s` : `${mote.animDuration}s`,
            animationDelay: `${mote.animDelay}s, ${mote.animDelay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default EcosystemParticles;
