import React, { useState, useEffect } from 'react';
import binocularImg from '../../assets/evs/Winged Buddies/ecosystem/binocular.svg';
import './BinocularCursor.css';

const BinocularCursor = ({ spottedBird, isHidden }) => {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    // Use requestAnimationFrame for smoother cursor tracking
    let animationFrameId;
    
    const handleMouseMove = (e) => {
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      className="ecosystem-binocular-cursor"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        display: isHidden ? 'none' : 'block'
      }}
    >
      {spottedBird && (
        <div className="binocular-tooltip">
           <div className="tooltip-header">
             <div className="tooltip-img-container">
               {spottedBird.isSprite ? (
                 <div 
                   className="tooltip-sprite" 
                   style={{ 
                     backgroundImage: `url("${spottedBird.image}")`,
                     backgroundSize: spottedBird.spriteSize,
                     backgroundPosition: '0 0'
                   }} 
                 />
               ) : (
                 <img src={spottedBird.image} alt={spottedBird.name} />
               )}
             </div>
             <div className="tooltip-name">{spottedBird.name}</div>
           </div>
        </div>
      )}
      <img src={binocularImg} alt="Binocular Cursor" />
    </div>
  );
};

export default BinocularCursor;
