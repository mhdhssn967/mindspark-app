import React, { useState, useEffect, useRef } from 'react';
import { birdsData } from './birdsData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import useSound from 'use-sound';
import correctSfx from '../../assets/sounds/correct.mp3';
import winSfx from '../../assets/sounds/win.mp3';
import './BirdIdentifierGame.css';

const BirdIdentifierGame = () => {
  const [currentBirdIndex, setCurrentBirdIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [openedClues, setOpenedClues] = useState(Array(6).fill(false));
  const [guess, setGuess] = useState('');
  const [shake, setShake] = useState(false);

  const [playCorrect] = useSound(correctSfx);
  const [playWin] = useSound(winSfx);
  const inputRef = useRef(null);

  useEffect(() => {
    selectRandomBird();
  }, []);

  const selectRandomBird = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * birdsData.length);
    } while (nextIndex === currentBirdIndex && birdsData.length > 1);
    
    setCurrentBirdIndex(nextIndex);
    setIsRevealed(false);
    setOpenedClues(Array(6).fill(false));
    setGuess('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const currentBird = birdsData[currentBirdIndex] || birdsData[0];

  const handleClueClick = (index) => {
    if (isRevealed || openedClues[index]) return;
    const newOpened = [...openedClues];
    newOpened[index] = true;
    setOpenedClues(newOpened);
    playCorrect();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleGuessChange = (e) => {
    setGuess(e.target.value);
  };

  const handleGuessSubmit = (e) => {
    e.preventDefault();
    if (isRevealed) return;

    if (guess.toLowerCase().trim() === currentBird.name.toLowerCase()) {
      setIsRevealed(true);
      setOpenedClues(Array(6).fill(true));
      playWin();
    } else if (guess.trim().length > 0) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="bird-identifier-root">
      <div className={`bird-game-container ${isRevealed ? 'solved-layout' : 'guessing-layout'}`}>
        
        {/* Clues Panel */}
        <div className="bird-clues-panel">
          <div className="clues-grid">
            {currentBird.clues.map((clue, index) => (
              <div 
                key={`${currentBird.id}-${index}`}
                className={`clue-card ${openedClues[index] ? 'opened' : ''}`}
                onClick={() => handleClueClick(index)}
              >
                {!openedClues[index] ? (
                  <div className="clue-icon-wrapper">
                    <span className="clue-question-mark">?</span>
                    <span className="clue-number">Clue {index + 1}</span>
                  </div>
                ) : (
                  <p className="clue-text">{clue}</p>
                )}
              </div>
            ))}
          </div>

          {!isRevealed ? (
            <form onSubmit={handleGuessSubmit} className="bird-guess-form">
              <input 
                ref={inputRef}
                type="text"
                value={guess}
                onChange={handleGuessChange}
                placeholder="Who am I?"
                className={`bird-guess-input ${shake ? 'shake' : ''}`}
                autoComplete="off"
              />
              <button type="submit" className="bird-guess-submit">Guess</button>
            </form>
          ) : (
            <div className="bird-success-actions flex flex-col items-center gap-4 mt-4">
              <h2 className="bird-name revealed">
                {currentBird.name}
                <CheckCircle2 className="inline ml-2 text-green-500 w-8 h-8" />
              </h2>
              
              <button onClick={selectRandomBird} className="ms-btn ms-btn-secondary mt-2">
                <span>Next Bird</span>
                <span className="ms-btn-icon"><ArrowRight className="w-6 h-6" /></span>
              </button>
            </div>
          )}
        </div>

        {/* Image Panel (Only visible/takes space when revealed) */}
        <div className={`bird-image-panel ${isRevealed ? 'visible' : ''}`}>
          <div className="bird-image-container">
            <img 
              src={currentBird.image} 
              alt={currentBird.name} 
              className="bird-image bird-burst"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default BirdIdentifierGame;
