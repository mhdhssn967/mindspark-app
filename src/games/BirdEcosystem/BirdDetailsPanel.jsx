import React, { useState, useEffect, useRef } from 'react';
import { X, Utensils, Waves, Star, Lightbulb, Volume2 } from 'lucide-react';
import './BirdDetailsPanel.css';
import { birdDetails } from './birdDetails';

const BirdDetailsPanel = ({ selectedBird, onClose, onMouseEnter, onMouseLeave, onPlaySound, onStopSound }) => {
  const [activeBird, setActiveBird] = useState(null);
  const [isNestModalOpen, setIsNestModalOpen] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (selectedBird) {
      setActiveBird(selectedBird);
    } else {
      setIsNestModalOpen(false);
    }
  }, [selectedBird]);

  const isOpen = !!selectedBird;
  const details = activeBird ? birdDetails.find(b => b.name === activeBird.name) : {};

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  return (
    <div 
      className={`bird-details-panel ${isOpen ? 'open' : ''}`}
      onClick={(e) => e.stopPropagation()}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: 'default' }}
    >
      <button className="close-panel-btn" onClick={onClose}><X size={24} color="#fff" /></button>
      
      {activeBird && (
        <div className="panel-content">
          
          <div className="panel-top">
            <div className="avatar-circle">
               {activeBird.isSprite ? (
                 <div 
                   className="panel-sprite" 
                   style={{ 
                     backgroundImage: `url("${activeBird.image}")`,
                     backgroundSize: activeBird.spriteSize,
                     backgroundPosition: '0 0'
                   }} 
                 />
               ) : (
                 <img src={activeBird.image} alt={activeBird.name} />
               )}
            </div>
            
            <div className="title-section">
              <h2 className="panel-title">{activeBird.name}</h2>
              <div className="habitat-badge">
                <Waves size={16} color="#fff" />
                <span>{details?.habitat}</span>
              </div>
              {details?.soundFile && (
                <div style={{ marginTop: '15px' }}>
                  <button className="sound-btn" onClick={playSound} style={{ 
                    background: 'rgba(255,255,255,0.15)', 
                    border: '1px solid rgba(255,255,255,0.3)', 
                    borderRadius: '20px', 
                    cursor: 'pointer', 
                    padding: '8px 16px', 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                  >
                    <Volume2 size={18} color="#fff" />
                    <span style={{color: 'white', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px'}}>PLAY BIRD CALL</span>
                  </button>
                  <audio 
                    ref={audioRef} 
                    src={details.soundFile} 
                    onPlay={onPlaySound}
                    onEnded={onStopSound}
                    onPause={onStopSound}
                  />
                </div>
              )}
            </div>
          </div>
          
          <div className="features-card">
            <div className="feature-row">
              <div className="feature-icon bg-green"><Utensils size={18} color="#fff"/></div>
              <div className="feature-text">
                <span className="feature-label">Food</span>
                <span className="feature-value">{details?.food}</span>
              </div>
            </div>
            <div className="feature-row">
              <div className="feature-icon bg-blue"><Waves size={18} color="#fff"/></div>
              <div className="feature-text">
                <span className="feature-label">Habitat</span>
                <span className="feature-value">{details?.habitat}</span>
              </div>
            </div>
            <div className="feature-row">
              <div className="feature-icon bg-gold"><Star size={18} color="#fff"/></div>
              <div className="feature-text">
                <span className="feature-label">Special Feature</span>
                <span className="feature-value">{details?.feature}</span>
              </div>
            </div>
          </div>
          
          {details?.nestImage && (
            <div className="nest-card">
              <div className="nest-header">Nest & Eggs</div>
              <div className="nest-body">
                <img 
                  src={details.nestImage} 
                  alt={`${activeBird.name} nest`} 
                  className="nest-img" 
                  onClick={() => setIsNestModalOpen(true)}
                  style={{ cursor: 'none' }}
                />
                {details?.nestFacts && (
                  <ul className="nest-facts-list">
                    {details.nestFacts.map((fact, index) => (
                      <li key={index}>{fact}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
          
          {details?.didYouKnow && (
            <div className="did-you-know-card">
              <div className="dyk-icon"><Lightbulb size={24} color="#4ade80" /></div>
              <div className="dyk-content">
                <span className="dyk-title">Did You Know?</span>
                <span className="dyk-text">{details.didYouKnow}</span>
              </div>
            </div>
          )}
          
        </div>
      )}

      {isNestModalOpen && details?.nestImage && (
        <div className="nest-modal-overlay" onClick={() => setIsNestModalOpen(false)}>
          <div className="nest-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setIsNestModalOpen(false)}>
              <X size={24} color="#fff" />
            </button>
            <div className="modal-left">
              <img src={details.nestImage} alt={`${activeBird.name} Large Nest`} className="modal-large-img" />
            </div>
            <div className="modal-right">
              <h3 className="modal-title">{activeBird.name} Nest</h3>
              <ul className="modal-facts-list">
                {details.nestFacts.map((fact, index) => (
                  <li key={index}>{fact}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BirdDetailsPanel;
