import React, { useState, useEffect, useRef } from 'react';
import bgImage from '../../assets/evs/Winged Buddies/ecosystem/image.webp';
import nightBgImage from '../../assets/evs/Winged Buddies/ecosystem/night.webp';
import morningBgmFile from '../../assets/evs/Winged Buddies/ecosystem/sounds/morning_bgm.m4a';
import nightBgmFile from '../../assets/evs/Winged Buddies/ecosystem/sounds/night_bgm.m4a';
import duckImg from '../../assets/evs/Winged Buddies/ecosystem/duck.svg';
import woodpeckerImg from '../../assets/evs/Winged Buddies/ecosystem/woodpecker.svg';
import parrotImg from '../../assets/evs/Winged Buddies/ecosystem/parrot.svg';
import kingfisherImg from '../../assets/evs/Winged Buddies/ecosystem/kingfisher.svg';
import eagleImg from '../../assets/evs/Winged Buddies/ecosystem/eagle.svg';
import storkImg from '../../assets/evs/Winged Buddies/ecosystem/stork.svg';
import hornbillImg from '../../assets/evs/Winged Buddies/ecosystem/hornbill.svg';
import wagtailImg from '../../assets/evs/Winged Buddies/ecosystem/wagtail.svg';
import groundbird2Img from '../../assets/evs/Winged Buddies/ecosystem/groundbird2.svg';
import sunbirdImg from '../../assets/evs/Winged Buddies/ecosystem/sunbird.svg';
import fishowlImg from '../../assets/evs/Winged Buddies/ecosystem/fishowl.svg';
import barnowlImg from '../../assets/evs/Winged Buddies/ecosystem/barnowl.webp';
import forestowlImg from '../../assets/evs/Winged Buddies/ecosystem/forestowl.svg';
import { Check } from 'lucide-react';
import EcosystemParticles from './EcosystemParticles';
import BinocularCursor from './BinocularCursor';
import BirdDetailsPanel from './BirdDetailsPanel';
import './BirdEcosystemGame.css';

const BirdEcosystemGame = () => {
  const [spottedBird, setSpottedBird] = useState(null);
  const [selectedBird, setSelectedBird] = useState(null);
  const [foundBirds, setFoundBirds] = useState(new Set());
  const [isPanelHovered, setIsPanelHovered] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [celestialRotation, setCelestialRotation] = useState(0);
  const [isBirdCallPlaying, setIsBirdCallPlaying] = useState(false);
  const bgmRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(isNightMode ? nightBgmFile : morningBgmFile);
    bgmRef.current = audio;
    audio.loop = true;
    audio.volume = isBirdCallPlaying ? 0.1 : 0.5;
    
    // Handle autoplay policies
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log("Autoplay prevented by browser:", error);
      });
    }

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [isNightMode]);

  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.volume = isBirdCallPlaying ? 0.1 : 0.5;
    }
  }, [isBirdCallPlaying]);

  const handleSpot = (bird) => {
    setSpottedBird(bird);
  };

  const handleLose = () => {
    setSpottedBird(null);
  };

  const handleSelect = (e, bird) => {
    e.stopPropagation();
    setSelectedBird(bird);
    setFoundBirds(prev => {
      const newSet = new Set(prev);
      newSet.add(bird.name);
      return newSet;
    });
  };

  const handleClosePanel = () => {
    setSelectedBird(null);
  };

  const handleRootClick = () => {
    setSelectedBird(null);
  };

  const handleCelestialClick = (e) => {
    e.stopPropagation();
    setCelestialRotation(prev => prev + 180);
    setIsNightMode(!isNightMode);
  };

  return (
    <div className={`bird-ecosystem-root ${isNightMode ? 'night-mode' : ''}`} style={{ cursor: 'none' }} onClick={handleRootClick}>
      <BinocularCursor spottedBird={spottedBird} isHidden={isPanelHovered} />
      <BirdDetailsPanel 
        selectedBird={selectedBird} 
        onClose={handleClosePanel} 
        onMouseEnter={() => setIsPanelHovered(true)}
        onMouseLeave={() => setIsPanelHovered(false)}
        onPlaySound={() => setIsBirdCallPlaying(true)}
        onStopSound={() => setIsBirdCallPlaying(false)}
      />

      <div className="ecosystem-scene-container" style={{ cursor: 'none' }}>
        <img 
          src={bgImage} 
          alt="Ecosystem Background" 
          className="ecosystem-bg-img"
        />
        <img 
          src={nightBgImage} 
          alt="Ecosystem Night Background" 
          className="ecosystem-bg-img night-bg-img"
        />
        
        <div className="celestial-container" style={{ transform: `rotate(${celestialRotation}deg)` }}>
          <div className="ecosystem-sun" onClick={handleCelestialClick}></div>
          <div className="ecosystem-moon" onClick={handleCelestialClick}></div>
        </div>

        <EcosystemParticles isNightMode={isNightMode} />
        
        <div 
          className="ecosystem-duck-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Duck', image: duckImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Duck', image: duckImg })}
        >
          {selectedBird?.name === 'Duck' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={duckImg} alt="Duck" className="ecosystem-duck-img" />
        </div>

        <div 
          className="ecosystem-woodpecker-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Woodpecker', image: woodpeckerImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Woodpecker', image: woodpeckerImg })}
        >
          {selectedBird?.name === 'Woodpecker' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={woodpeckerImg} alt="Woodpecker" className="ecosystem-woodpecker-img" />
        </div>

        <div 
          className="ecosystem-parrot-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Parrot', image: parrotImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Parrot', image: parrotImg })}
        >
          {selectedBird?.name === 'Parrot' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={parrotImg} alt="Parrot" className="ecosystem-parrot-img" />
        </div>

        <div 
          className="ecosystem-kingfisher-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Kingfisher', image: kingfisherImg, isSprite: true, spriteSize: '603% 200%' })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Kingfisher', image: kingfisherImg, isSprite: true, spriteSize: '603% 200%' })}
        >
          {selectedBird?.name === 'Kingfisher' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <div 
            className="ecosystem-kingfisher-sprite flipped" 
            style={{ backgroundImage: `url("${kingfisherImg}")` }}
          />
        </div>

        <div 
          className="ecosystem-kingfisher-wrapper-2"
          onMouseEnter={() => handleSpot({ name: 'Kingfisher', image: kingfisherImg, isSprite: true, spriteSize: '603% 200%' })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Kingfisher', image: kingfisherImg, isSprite: true, spriteSize: '603% 200%' })}
        >
          {selectedBird?.name === 'Kingfisher' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <div className="ecosystem-kingfisher-sprite" style={{ backgroundImage: `url("${kingfisherImg}")` }}></div>
        </div>

        {isNightMode && (
          <>
            <div 
              className="ecosystem-fishowl-wrapper"
              onMouseEnter={() => handleSpot({ name: 'Fish Owl', image: fishowlImg, isSprite: true, spriteSize: '600% 100%' })}
              onMouseLeave={handleLose}
              onClick={(e) => handleSelect(e, { name: 'Fish Owl', image: fishowlImg, isSprite: true, spriteSize: '600% 100%' })}
            >
              {selectedBird?.name === 'Fish Owl' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
              <div 
                className="ecosystem-fishowl-sprite" 
                style={{ backgroundImage: `url("${fishowlImg}")` }}
              />
            </div>
            <div
              className="ecosystem-barnowl-wrapper"
              style={{ position: 'absolute', top: '12%', left: '10%', width: '4%', zIndex: 15 }}
              onMouseEnter={() => handleSpot({ name: 'Barn Owl', image: barnowlImg })}
              onMouseLeave={handleLose}
              onClick={(e) => handleSelect(e, { name: 'Barn Owl', image: barnowlImg })}
            >
              {selectedBird?.name === 'Barn Owl' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
              <img 
                src={barnowlImg} 
                alt="Barn Owl" 
                style={{ width: '100%', display: 'block', animation: 'slow-sway 4s ease-in-out infinite' }} 
              />
            </div>

            <div
              className="ecosystem-forestowl-wrapper"
              style={{ position: 'absolute', top: '28%', left: '78%', width: '6%', zIndex: 15 }}
              onMouseEnter={() => handleSpot({ name: 'Forest Owl', image: forestowlImg })}
              onMouseLeave={handleLose}
              onClick={(e) => handleSelect(e, { name: 'Forest Owl', image: forestowlImg })}
            >
              {selectedBird?.name === 'Forest Owl' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
              <img 
                src={forestowlImg} 
                alt="Forest Owl" 
                style={{ width: '100%', display: 'block', animation: 'slow-sway-flipped 4.5s ease-in-out infinite' }} 
              />
            </div>
          </>
        )}

        <div 
          className="ecosystem-eagle-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Eagle', image: eagleImg, isSprite: true, spriteSize: '500% 200%' })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Eagle', image: eagleImg, isSprite: true, spriteSize: '500% 200%' })}
        >
          {selectedBird?.name === 'Eagle' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <div 
            className="ecosystem-eagle-sprite" 
            style={{ backgroundImage: `url("${eagleImg}")` }}
          />
        </div>

        <div 
          className="ecosystem-stork-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Stork', image: storkImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Stork', image: storkImg })}
        >
          {selectedBird?.name === 'Stork' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={storkImg} alt="Stork" className="ecosystem-stork-img" />
        </div>

        <div 
          className="ecosystem-hornbill-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Hornbill', image: hornbillImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Hornbill', image: hornbillImg })}
        >
          {selectedBird?.name === 'Hornbill' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={hornbillImg} alt="Hornbill" className="ecosystem-hornbill-img" />
        </div>

        <div 
          className="ecosystem-wagtail-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Wagtail', image: wagtailImg })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Wagtail', image: wagtailImg })}
        >
          {selectedBird?.name === 'Wagtail' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={wagtailImg} alt="Wagtail" className="ecosystem-wagtail-img" />
        </div>

        <div 
          className="ecosystem-groundbird2-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Myna', image: groundbird2Img })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Myna', image: groundbird2Img })}
        >
          {selectedBird?.name === 'Myna' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <img src={groundbird2Img} alt="Groundbird 2" className="ecosystem-groundbird2-img" />
        </div>

        <div 
          className="ecosystem-sunbird-wrapper"
          onMouseEnter={() => handleSpot({ name: 'Sunbird', image: sunbirdImg, isSprite: true, spriteSize: '200% 100%' })}
          onMouseLeave={handleLose}
          onClick={(e) => handleSelect(e, { name: 'Sunbird', image: sunbirdImg, isSprite: true, spriteSize: '200% 100%' })}
        >
          {selectedBird?.name === 'Sunbird' && <div className="selected-bird-box"><Check size={20} strokeWidth={4} color="#fff" /></div>}
          <div 
            className="ecosystem-sunbird-sprite" 
            style={{ backgroundImage: `url("${sunbirdImg}")` }}
          />
        </div>
      </div>
    </div>
  );
};

export default BirdEcosystemGame;
