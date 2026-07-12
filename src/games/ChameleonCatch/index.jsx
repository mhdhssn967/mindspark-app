import React, { useState, useEffect, useRef } from 'react';
import useStore from '../../store/useStore';
import { Home, ArrowRight, Check, PartyPopper } from 'lucide-react';
import useSound from 'use-sound';
import Confetti from 'react-confetti';

import ForestBackground from './components/ForestBackground';
import ChameleonSVG from './components/ChameleonSVG';

import { PROFILES, PROFILE_FIELDS } from '../../data/profiles';

import correctSfx from '../../assets/sounds/correct.mp3';
import wrongSfx from '../../assets/sounds/wrong.mp3';
import winSfx from '../../assets/sounds/win.mp3';

const CHAM_SCALE = 0.72;
const BRANCH_SVG_Y = 440;

const FloatingAnswer = ({ bug, onTap, teamColor }) => {
  if (bug.caught) return null;
  const isFlashing = bug.flashing;
  
  return (
    <div
      onPointerDown={(e) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        e.stopPropagation();
        onTap(bug.id);
      }}
      style={{
        position:       "absolute",
        left:           bug.x,
        top:            bug.y,
        transform:      "translate(-50%, -50%)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        cursor:         "pointer",
        userSelect:     "none",
        zIndex:         5,
        animation:      isFlashing
          ? "bugFlash 0.15s ease-in-out 3"
          : `bugFloat 3s ease-in-out infinite ${(bug.phase ?? 0) * 0.16}s`,
        willChange:     "transform",
      }}
    >
      <div style={{
        background:    isFlashing ? "rgba(239,68,68,0.92)" : "rgba(255,255,255,0.95)",
        border:        `3px solid ${isFlashing ? "#EF4444" : teamColor}`,
        borderRadius:  16,
        padding:       "10px 20px",
        fontSize:      18,
        fontWeight:    800,
        color:         isFlashing ? "#fff" : "#18181b",
        boxShadow:     `0 6px 16px rgba(0,0,0,0.6)`,
        maxWidth:      240,
        textAlign:     "center",
        wordWrap:      "break-word",
      }}>
        {bug.value}
      </div>
    </div>
  );
};

const ChameleonCatchGame = () => {
  const { setGameState, addScore } = useStore();
  
  // Game states
  const [activeProfile, setActiveProfile] = useState(null);
  const [fieldIndex, setFieldIndex] = useState(0);
  const [completedFields, setCompletedFields] = useState({});
  const [phase, setPhase] = useState('PLAYING'); // PLAYING, COMPLETE
  
  // Canvas / Bugs state
  const [options, setOptions] = useState([]);
  const [tongue, setTongue] = useState(null);
  const [dizzy, setDizzy] = useState(false);
  const [canvasDimensions, setCanvasDimensions] = useState({ w: 800, h: 600 });
  const containerRef = useRef(null);

  const [playCorrect] = useSound(correctSfx);
  const [playWrong] = useSound(wrongSfx);
  const [playWin] = useSound(winSfx);

  // Pick random profile on mount
  useEffect(() => {
    startRandomProfile();
  }, []);

  const startRandomProfile = () => {
    const randomProfile = PROFILES[Math.floor(Math.random() * PROFILES.length)];
    setActiveProfile(randomProfile);
    setFieldIndex(0);
    setCompletedFields({});
    setPhase('PLAYING');
    setTongue(null);
    setDizzy(false);
  };

  // Generate bugs for current field
  useEffect(() => {
    if (phase !== 'PLAYING' || !activeProfile || !canvasDimensions.w) return;
    if (fieldIndex >= PROFILE_FIELDS.length) {
      setPhase('COMPLETE');
      playWin();
      return;
    }

    const currentField = PROFILE_FIELDS[fieldIndex];
    const correctValue = activeProfile[currentField.key];
    
    const otherProfiles = PROFILES.filter(p => p.id !== activeProfile.id);
    const shuffledOthers = [...otherProfiles].sort(() => Math.random() - 0.5);
    
    const wrongValues = new Set();
    let i = 0;
    while(wrongValues.size < 4 && i < shuffledOthers.length) {
      const val = shuffledOthers[i][currentField.key];
      if (val !== correctValue) wrongValues.add(val);
      i++;
    }

    const newOptions = [
      { id: 'correct', value: correctValue, isCorrect: true },
      ...Array.from(wrongValues).map((val, idx) => ({ id: `wrong-${idx}`, value: val, isCorrect: false }))
    ].sort(() => Math.random() - 0.5);

    // Initial positioning
    const bugsWithPos = newOptions.map(opt => ({
      ...opt,
      bugType: 'text',
      emoji: '🦟',
      size: 50,
      x: 100 + Math.random() * (canvasDimensions.w - 200),
      y: 50 + Math.random() * (canvasDimensions.h - 300),
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      caught: false,
      flashing: false,
      phase: Math.random() * 10
    }));

    setOptions(bugsWithPos);
  }, [fieldIndex, activeProfile, phase, canvasDimensions.w, canvasDimensions.h]); // playWin omitted to avoid issues

  // Movement loop for bugs
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const interval = setInterval(() => {
      setOptions(prev => prev.map(bug => {
        if (bug.caught) return bug;
        
        let newX = bug.x + bug.vx;
        let newY = bug.y + bug.vy;
        let newVx = bug.vx;
        let newVy = bug.vy;

        // Bounce off walls (accounting for container size)
        if (newX < 60 || newX > canvasDimensions.w - 60) newVx *= -1;
        if (newY < 60 || newY > canvasDimensions.h - 250) newVy *= -1;

        // Add some random wandering
        if (Math.random() < 0.05) {
          newVx += (Math.random() - 0.5) * 2;
          newVy += (Math.random() - 0.5) * 2;
        }

        // Speed limit
        const speed = Math.sqrt(newVx * newVx + newVy * newVy);
        if (speed > 4) {
          newVx = (newVx / speed) * 4;
          newVy = (newVy / speed) * 4;
        }

        return { ...bug, x: newX, y: newY, vx: newVx, vy: newVy };
      }));
    }, 50);

    return () => clearInterval(interval);
  }, [phase, canvasDimensions]);

  // Handle Resize for canvas
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setCanvasDimensions({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight
        });
      }
    };
    window.addEventListener('resize', handleResize);
    // Slight delay to ensure flex layout has settled
    setTimeout(handleResize, 100);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleBugTap = (bugId) => {
    if (tongue || dizzy || phase !== 'PLAYING') return;

    const bug = options.find(b => b.id === bugId);
    if (!bug || bug.caught) return;

    setTongue({ targetX: bug.x, targetY: bug.y });

    setTimeout(() => {
      if (bug.isCorrect) {
        setOptions(prev => prev.map(b => b.id === bugId ? { ...b, caught: true } : b));
      } else {
        setOptions(prev => prev.map(b => b.id === bugId ? { ...b, flashing: true } : b));
      }
      
      setTimeout(() => {
        setTongue(null);
        if (bug.isCorrect) {
          playCorrect();
          addScore(20);
          const currentFieldKey = PROFILE_FIELDS[fieldIndex].key;
          setCompletedFields(prev => ({
            ...prev,
            [currentFieldKey]: bug.value
          }));
          setFieldIndex(prev => prev + 1);
        } else {
          playWrong();
          setDizzy(true);
          setTimeout(() => {
            setDizzy(false);
            setOptions(prev => prev.map(b => b.id === bugId ? { ...b, flashing: false } : b));
          }, 800);
        }
      }, 300); // Wait a bit after tongue retracts before moving to next question
    }, 285); // Matches tongue strike timing
  };

  if (!activeProfile) return null;

  const branchY = Math.round(canvasDimensions.h * 0.6);
  const divTop = branchY - BRANCH_SVG_Y * CHAM_SCALE + 200;

  return (
    <div className="w-full h-screen bg-[#060B18] flex flex-col font-sans overflow-hidden">
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Game Area (70%) */}
        <div 
          ref={containerRef}
          className="flex-[7] relative overflow-hidden bg-[#060B18]"
        >
          {/* Question Overlay */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
            <div className="bg-[#84cc16] text-[#060B18] px-10 py-3 rounded-full font-black text-2xl md:text-3xl shadow-lg shadow-[#84cc16]/30 border-4 border-[#4d7c0f] font-display tracking-wide whitespace-nowrap">
              {phase === 'PLAYING' && PROFILE_FIELDS[fieldIndex] ? PROFILE_FIELDS[fieldIndex].question : 'Profile Complete!'}
            </div>
          </div>
          <ForestBackground />

          <div className="absolute inset-0 z-10 pointer-events-none">
            <ChameleonSVG 
              flip={false} 
              tongue={tongue} 
              dizzy={dizzy} 
              canvasW={canvasDimensions.w} 
              divTop={divTop} 
              scale={CHAM_SCALE} 
            />
          </div>

          <div className="absolute inset-0 z-20">
            <style>{`
              @keyframes bugFloat { 0%,100%{transform:translate(-50%,-50%) translateY(0)} 50%{transform:translate(-50%,-50%) translateY(-6px)} }
              @keyframes bugFlash {
                0%,100%{filter:brightness(0.5) saturate(2) hue-rotate(-20deg);transform:translate(-50%,-50%) scale(1)}
                50%    {filter:brightness(1.5);transform:translate(-50%,-50%) scale(1.1)}
              }
            `}</style>
            {phase === 'PLAYING' && options.map((bug) => (
              <FloatingAnswer 
                key={bug.id} 
                bug={bug} 
                onTap={handleBugTap} 
                teamColor="#84cc16" 
              />
            ))}
          </div>

          {phase === 'COMPLETE' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
              <Confetti recycle={false} numberOfPieces={300} />
              <PartyPopper size={80} className="text-[#84cc16] mb-6 animate-bounce drop-shadow-lg" />
              <h2 className="text-4xl font-black text-white drop-shadow-md mb-8 font-display">
                Profile Built!
              </h2>
              <button 
                onClick={startRandomProfile}
                className="bg-[#84cc16] text-[#060B18] px-8 py-4 rounded-full font-bold text-2xl shadow-[0_6px_0_#4d7c0f] hover:translate-y-[2px] hover:shadow-[0_4px_0_#4d7c0f] active:translate-y-[6px] active:shadow-none transition-all flex items-center gap-3"
              >
                Next Profile <ArrowRight size={24} />
              </button>
            </div>
          )}
        </div>

        {/* Right Side: Profile Card (30%) */}
        <div className="flex-[3] bg-white border-l-4 border-[#84cc16] shadow-[-10px_0_30px_rgba(0,0,0,0.5)] flex flex-col relative z-30">
          <div className="w-full bg-[#f4f4f5] border-b-2 border-gray-200 p-8 flex flex-col items-center justify-center min-h-[260px]">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white z-10 mb-6">
              <img 
                src={activeProfile.image} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="text-center w-full">
              {completedFields['name'] ? (
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#18181b] animate-[popIn_0.5s_ease-out] font-display tracking-wide">{completedFields['name']}</h2>
              ) : (
                <div className="h-8 bg-gray-300 rounded-full w-3/4 mx-auto animate-pulse"></div>
              )}
            </div>
          </div>

          <div className="p-8 flex-1 flex flex-col gap-6 overflow-y-auto bg-[#fafafa]">
            {PROFILE_FIELDS.slice(1).map(field => {
              const isRevealed = !!completedFields[field.key];
              const isCurrent = phase === 'PLAYING' && PROFILE_FIELDS[fieldIndex]?.key === field.key;
              
              return (
                <div 
                  key={field.key} 
                  className={`bg-white rounded-xl p-5 md:p-6 border-2 transition-all duration-300 shadow-sm ${
                    isCurrent ? 'border-[#84cc16] ring-4 ring-[#84cc16]/20 transform scale-[1.02] z-10' : 
                    isRevealed ? 'border-[#a1a1aa]' : 'border-gray-200 opacity-50'
                  }`}
                >
                  <div className="text-xs md:text-sm lg:text-base font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                    {field.label}
                    {isRevealed && <Check size={20} className="text-[#84cc16]" strokeWidth={4} />}
                  </div>
                  {isRevealed ? (
                    <div className="text-[#27272a] font-bold text-lg md:text-xl lg:text-2xl leading-snug animate-[popIn_0.4s_ease-out]">
                      {completedFields[field.key]}
                    </div>
                  ) : (
                    <div className="h-4 bg-gray-200 rounded-full w-full mt-2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes popIn {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default ChameleonCatchGame;