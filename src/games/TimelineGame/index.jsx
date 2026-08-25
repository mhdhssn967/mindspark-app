import React, { useState, useEffect, useMemo } from 'react';
import useStore from '../../store/useStore';
import { Check, X } from 'lucide-react';
import useSound from 'use-sound';

// Assets
import shipPng from '../../assets/evs_chapter_2_timeline/ship.webp';
import seaPng from '../../assets/evs_chapter_2_timeline/sea.webp';
import merchantScenePng from '../../assets/evs_chapter_2_timeline/merchant_scene.webp';
import item1Png from '../../assets/evs_chapter_2_timeline/item1.webp';
import item2Png from '../../assets/evs_chapter_2_timeline/item2.webp';
import item3Png from '../../assets/evs_chapter_2_timeline/item3.webp';
import item4Png from '../../assets/evs_chapter_2_timeline/item4.webp';
import handshakePng from '../../assets/evs_chapter_2_timeline/handshake.webp';
import factory1Png from '../../assets/evs_chapter_2_timeline/factory1.webp';
import factory2Png from '../../assets/evs_chapter_2_timeline/facktory2.webp';
import factory3Png from '../../assets/evs_chapter_2_timeline/factory3.webp';
import factory4Png from '../../assets/evs_chapter_2_timeline/factory4.webp';
import freebgPng from '../../assets/evs_chapter_2_timeline/freebg.webp';
import mischiefBritishPng from '../../assets/evs_chapter_2_timeline/mischief_british.webp';
import indianKingPng from '../../assets/evs_chapter_2_timeline/indian_king.webp';
import britishOfficerPng from '../../assets/evs_chapter_2_timeline/british_officer.webp';
import oldindiaPng from '../../assets/evs_chapter_2_timeline/oldindia.webp';
import indiagroupleftPng from '../../assets/evs_chapter_2_timeline/indiagroupleft.webp';
import indiagroupleft2Png from '../../assets/evs_chapter_2_timeline/indiagroupleft2.webp';
import indiagrouprightPng from '../../assets/evs_chapter_2_timeline/indiagroupright.webp';
import indiagroup2rightPng from '../../assets/evs_chapter_2_timeline/indiagroup2right.webp';
import scene4bririthPng from '../../assets/evs_chapter_2_timeline/scene4bririth.webp';
import scene5bgPng from '../../assets/evs_chapter_2_timeline/scene5bg.webp';
import ukUnionFlagSvg from '../../assets/evs_chapter_2_timeline/UK-union-flag.svg';
import indiaMapSvg from '../../assets/india.svg';

// Sounds
import correctSfx from '../../assets/sounds/correct.mp3';
import wrongSfx from '../../assets/sounds/wrong.mp3';
import winSfx from '../../assets/sounds/win.mp3';

const TypewriterText = ({ text, speed = 40, keyProp }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, keyProp]);
  
  return <span>{displayedText}</span>;
};

const SCENES = [
  {
    id: 1,
    introText: "India was historically known as the 'Golden Bird', a land of immense wealth, exotic spices, and rich culture. This legendary prosperity attracted traders and explorers from all over the world...",
    question: "How did the foreigners first come to India?",
    options: ['By Air', 'By Train', 'By Sea'],
    correct: 'By Sea',
    animDuration: 4500,
  },
  {
    id: 2,
    introText: "Foreign traders were amazed by India's high-quality cotton, silk, and rare spices like pepper and cardamom. They set up trading posts to buy these valuable goods.",
    question: "Why did they come to India?",
    options: ['To build houses', 'To buy spices and cotton', 'To play games'],
    correct: 'To buy spices and cotton',
    animDuration: 3500,
  },
  {
    id: 3,
    introText: "Gradually, the traders gained favor with local kings, acquiring land and special privileges. However, they didn't want this land for farming—they had a much bigger plan to secure their wealth.",
    question: "What did the British do with their special privileges?",
    options: ['They built large temples', 'They set up huge factories', 'They opened local schools'],
    correct: 'They set up huge factories',
    animDuration: 1500,
  },
  {
    id: 4,
    introText: "Yes! The British set up huge factories to store their goods, protect their trade, and house their growing armies. As they made more profit, their ambitions grew rapidly.",
    question: "What did the British do as their business expanded?",
    options: ['They returned to Europe', 'They built more factories across India', 'They closed their business'],
    correct: 'They built more factories across India',
    animDuration: 4000,
  },
  {
    id: 5,
    introText: "At that time, India was not a united country but was divided into many small kingdoms. The local rulers were often jealous and fought bitterly against one another, making the entire region vulnerable.",
    question: "Why did the foreigners find it easy to conquer India?",
    options: ['Kings worked together', 'Kings fought each other', 'Everyone left India'],
    correct: 'Kings fought each other',
    animDuration: 3000,
  },
  {
    id: 6,
    introText: "Taking advantage of the divided kingdoms, the British easily conquered the native rulers using advanced war tactics and modern weapons like cannons and guns.",
    question: "Which army had better weapons?",
    options: ['Indian army', 'British army', 'Both same'],
    correct: 'British army',
    animDuration: 3500,
  },
  {
    id: 7,
    introText: "By defeating local rulers or making them allies, they gradually took control of the entire subcontinent, establishing their dominion over India.",
    question: "For nearly how long did the British rule India?",
    options: ['20 years', '50 years', 'Nearly 200 years'],
    correct: 'Nearly 200 years',
    animDuration: 5000,
  }
];

const TimelineGame = () => {
  const { setGameState, addScore } = useStore();
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [phase, setPhase] = useState('INTRO_FULL'); // 'INTRO_FULL', 'QUESTION_SPLIT', 'CORRECT_FEEDBACK', 'ANIMATING_FULL'
  const [selected, setSelected] = useState(null);

  const [playCorrect] = useSound(correctSfx);
  const [playWrong] = useSound(wrongSfx);
  const [playWin] = useSound(winSfx);

  const sceneData = SCENES[currentSceneIdx];

  const shuffledOptions = useMemo(() => {
    if (!sceneData) return [];
    return [...sceneData.options].sort(() => Math.random() - 0.5);
  }, [sceneData?.id]);

  useEffect(() => {
    if (!sceneData) return;
    
    if (phase === 'INTRO_FULL') {
      const timer = setTimeout(() => {
        setPhase('QUESTION_SPLIT');
      }, 7500);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'CORRECT_FEEDBACK') {
      const timer = setTimeout(() => {
        setPhase('ANIMATING_FULL');
        setSelected(null);
      }, 2000);
      return () => clearTimeout(timer);
    }

    if (phase === 'ANIMATING_FULL') {
      const timer = setTimeout(() => {
        if (currentSceneIdx === SCENES.length - 1) {
          setPhase('FINISHED');
        } else {
          setCurrentSceneIdx(prev => prev + 1);
          setPhase('INTRO_FULL');
        }
      }, sceneData.animDuration);
      return () => clearTimeout(timer);
    }
  }, [phase, currentSceneIdx, sceneData, setGameState]);

  const handleOptionClick = (opt) => {
    if (phase !== 'QUESTION_SPLIT') return;
    setSelected(opt);

    if (opt === sceneData.correct) {
      playWin();
      addScore(100);
      setPhase('CORRECT_FEEDBACK');
    } else {
      playWrong();
      setTimeout(() => {
        setSelected(null);
      }, 1000);
    }
  };

  if (!sceneData) return null;

  const isFullLeft = phase === 'INTRO_FULL' || phase === 'ANIMATING_FULL';

  const items = [item1Png, item2Png, item3Png, item4Png];

  return (
    <div className="relative w-full h-full min-h-[600px] rounded-[32px] overflow-hidden border-4 border-white/40 shadow-2xl bg-white flex">
      <div 
        className="relative h-full overflow-hidden transition-all duration-1000 ease-in-out flex-shrink-0 bg-[#EAF6FF]"
        style={{ width: isFullLeft ? '100%' : '60%' }}
      >
        {(phase === 'INTRO_FULL' || phase === 'QUESTION_SPLIT' || phase === 'CORRECT_FEEDBACK') && (
          <div className="absolute top-10 left-10 right-10 bg-[#17392E]/70 backdrop-blur-md p-6 md:p-8 rounded-[24px] text-white font-sans font-bold text-2xl md:text-3xl leading-relaxed shadow-xl border-2 border-white/10 z-50 ms-pop-in">
            <TypewriterText text={sceneData.introText} speed={40} keyProp={sceneData.id} />
          </div>
        )}

        {sceneData.id === 1 && (
          <>
            <img src={seaPng} alt="Sea" className="absolute inset-0 w-full h-full object-cover" />
            <img src={shipPng} alt="Ship" className="absolute bottom-[18%] object-contain"
              style={{ 
                width: '680px',
                left: phase === 'ANIMATING_FULL' ? 'calc(100% - 680px)' : '-780px',
                transition: 'left 4.5s linear',
                animation: phase === 'ANIMATING_FULL' ? 'ship-bob 4.5s linear forwards' : 'none',
                zIndex: 10,
                filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.4))'
              }}
            />
          </>
        )}

        {sceneData.id === 2 && (
          <>
            <img src={merchantScenePng} alt="Merchant" className="absolute inset-0 w-full h-full object-cover" />
            {items.map((item, index) => {
              const row = Math.floor(index / 2);
              const col = index % 2;
              return (
                <img key={index} src={item} alt="Item" className="absolute object-contain drop-shadow-lg z-30"
                  style={{
                    width: '120px',
                    bottom: `${10 + row * 8}%`,
                    right: `${15 + col * 12}%`,
                    transition: 'all 1.5s ease-in-out',
                    transitionDelay: phase === 'ANIMATING_FULL' ? `${index * 0.4}s` : '0s',
                    transform: phase === 'ANIMATING_FULL' ? 'translate(-600px, -150px) scale(0.3)' : 'none',
                    opacity: phase === 'ANIMATING_FULL' ? 0 : 1
                  }}
                />
              );
            })}
          </>
        )}

        {sceneData.id === 3 && (
          <div className="absolute inset-0">
            <img src={handshakePng} alt="Handshake" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        )}

        {/* --- SCENE 4 VISUALS --- */}
        {sceneData.id === 4 && (
          <div className="absolute inset-0">
            <img src={freebgPng} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
            <img src={mischiefBritishPng} alt="Mischievous British" className="absolute bottom-[5%] h-[70%] object-contain z-30" 
                 style={{ animation: 'walk-in-left 2s ease-out forwards' }} />
            <div className="absolute inset-0 z-20">
              <img src={factory1Png} className={`absolute bottom-[50%] left-[28%] w-[450px] transition-all duration-[600ms] ease-out ${phase === 'ANIMATING_FULL' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} style={{ transitionDelay: phase === 'ANIMATING_FULL' ? '0.2s' : '0s' }} />
              <img src={factory2Png} className={`absolute bottom-[48%] left-[60%] w-[450px] transition-all duration-[600ms] ease-out ${phase === 'ANIMATING_FULL' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} style={{ transitionDelay: phase === 'ANIMATING_FULL' ? '0.7s' : '0s' }} />
              <img src={factory3Png} className={`absolute bottom-[5%] left-[25%] w-[450px] transition-all duration-[600ms] ease-out ${phase === 'ANIMATING_FULL' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} style={{ transitionDelay: phase === 'ANIMATING_FULL' ? '1.2s' : '0s' }} />
              <img src={factory4Png} className={`absolute bottom-[2%] left-[55%] w-[450px] transition-all duration-[600ms] ease-out ${phase === 'ANIMATING_FULL' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} style={{ transitionDelay: phase === 'ANIMATING_FULL' ? '1.7s' : '0s' }} />
            </div>
          </div>
        )}

        {/* --- SCENE 5 VISUALS --- */}
        {sceneData.id === 5 && (
          <div className="absolute inset-0">
            <img src={oldindiaPng} alt="Old India" className="absolute inset-0 w-full h-full object-cover" />
            
            <div className="absolute top-[5%] left-[2%] bottom-[5%] w-[70%] z-20">
              <img src={indiagroupleftPng} className="absolute top-[5%] left-[5%] w-[300px] object-contain transition-all duration-[1500ms] ease-in-out" 
                   style={{ transform: phase === 'ANIMATING_FULL' ? 'translate(160px, 120px)' : 'none' }} />
                   
              <img src={indiagroupleft2Png} className="absolute bottom-[5%] left-[5%] w-[300px] object-contain transition-all duration-[1500ms] ease-in-out"
                   style={{ transform: phase === 'ANIMATING_FULL' ? 'translate(160px, -120px)' : 'none' }} />
                   
              <img src={indiagrouprightPng} className="absolute top-[5%] right-[5%] w-[300px] object-contain transition-all duration-[1500ms] ease-in-out"
                   style={{ transform: phase === 'ANIMATING_FULL' ? 'translate(-160px, 120px)' : 'none' }} />
                   
              <img src={indiagroup2rightPng} className="absolute bottom-[5%] right-[5%] w-[300px] object-contain transition-all duration-[1500ms] ease-in-out"
                   style={{ transform: phase === 'ANIMATING_FULL' ? 'translate(-160px, -120px)' : 'none' }} />
            </div>

            <img src={scene4bririthPng} alt="British Observer" className={`absolute bottom-[10%] right-[2%] h-[55%] object-contain z-30 transition-all duration-1000 ease-in-out ${phase === 'ANIMATING_FULL' ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'}`} />
          </div>
        )}

        {/* --- SCENE 6 VISUALS --- */}
        {sceneData.id === 6 && (
          <div className="absolute inset-0">
            <img src={scene5bgPng} alt="Battlefield" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        )}

        {/* --- SCENE 7 VISUALS --- */}
        {sceneData.id === 7 && (
          <div className="absolute inset-0 bg-[#FFF9EE] flex justify-center items-center">
            <div className="relative w-full h-full flex justify-center items-center">
               <img src={indiaMapSvg} alt="India Map Outline" className="absolute h-[80%] object-contain opacity-30 z-10" />
               
               <div className="absolute inset-0 flex justify-center items-center overflow-hidden z-20"
                    style={{ animation: 'fill-map 6s ease-in-out forwards' }}>
                  <img src={indiaMapSvg} alt="India Map Filled" className="h-[80%] object-contain filter-red-map drop-shadow-2xl"
                       style={{ filter: 'brightness(0.5) sepia(1) hue-rotate(-50deg) saturate(5)' }} />
               </div>
               
               <img src={ukUnionFlagSvg} alt="British Flag" className="absolute top-1/2 left-1/2 w-[350px] z-30 drop-shadow-2xl" 
                    style={{ animation: 'pop-in-delayed-flag 7s ease-out forwards' }} />
            </div>
            
            {phase === 'ANIMATING_FULL' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
                <h1 className="text-7xl font-sans font-extrabold text-[#D8455A] ms-pop-in shadow-2xl bg-white px-12 py-6 border-8 border-[#D8455A] rounded-3xl transform -rotate-6">
                  BRITISH RULE
                </h1>
              </div>
            )}
          </div>
        )}
      </div>

      <div 
        className="h-full bg-[#FFF9EE] flex flex-col justify-center transition-all duration-1000 ease-in-out border-l-4 border-dashed border-[#FFC64B] overflow-hidden flex-shrink-0 relative"
        style={{ width: isFullLeft ? '0%' : '40%', opacity: isFullLeft ? 0 : 1 }}
      >
        <div className="p-8 w-full min-w-[350px]">
          <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-[#3D3752] mb-10 leading-tight ms-pop-in" key={`q-${sceneData.id}`}>
            {sceneData.question}
          </h2>
          
          <div className="flex flex-col gap-5 w-full ms-pop-in" key={`opts-${sceneData.id}`}>
            {shuffledOptions.map((opt) => {
              const isSelected = selected === opt;
              const isCorrect = opt === sceneData.correct;
              let btnClass = "ms-btn ms-btn-primary w-full text-2xl justify-start px-8 py-5 hover:scale-[1.02] active:scale-[0.98]";
              let icon = <div className="w-8 h-8 rounded-full border-[3px] border-white/50 mr-5" />;
              
              if (selected && isSelected) {
                if (isCorrect) {
                  btnClass = "ms-btn w-full text-2xl justify-start px-8 py-5 bg-[#2E9A54] hover:bg-[#258245] border-[#17392E] text-white shadow-[0_6px_0_#17392E]";
                  icon = <Check className="w-8 h-8 mr-5 text-white" strokeWidth={4} />;
                } else {
                  btnClass = "ms-btn w-full text-2xl justify-start px-8 py-5 bg-[#FF6B6B] hover:bg-[#D8455A] border-[#D8455A] text-white shadow-[0_6px_0_#A83244]";
                  icon = <X className="w-8 h-8 mr-5 text-white" strokeWidth={4} />;
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  className={btnClass}
                  disabled={selected !== null}
                >
                  {icon}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {phase === 'CORRECT_FEEDBACK' && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-white/60 backdrop-blur-md ms-pop-in">
            <div className="ms-card bg-[#5FD98A] border-4 border-[#2E9A54] text-[#17392E] px-12 py-8 text-6xl font-sans font-extrabold transform rotate-[-5deg] shadow-[0_15px_30px_rgba(46,154,84,0.3)]">
              Correct! ✨
            </div>
          </div>
        )}

        {phase === 'FINISHED' && (
          <div className="absolute inset-0 bg-[#FFF9EE] z-50 flex flex-col items-center justify-center ms-pop-in border-8 border-[#FFC64B] rounded-[24px]">
            <h1 className="text-7xl font-extrabold font-sans text-[#3D3752] mb-6 drop-shadow-sm">Timeline Complete!</h1>
            <p className="text-3xl text-[#6B647F] font-bold mb-12">You've successfully learned about the British Arrival.</p>
            <button 
              onClick={() => setGameState('MENU')}
              className="ms-btn bg-[#FF9F43] hover:bg-[#F28522] border-[#D16400] shadow-[0_6px_0_#D16400] text-white px-12 py-6 text-4xl"
            >
              <Check className="w-10 h-10 mr-4" strokeWidth={4} />
              <span>Finish & Go Home</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes ship-bob {
          0% { transform: translateY(0) rotate(0deg); }
          15% { transform: translateY(-40px) rotate(-3deg); }
          30% { transform: translateY(10px) rotate(3deg); }
          45% { transform: translateY(-30px) rotate(-2deg); }
          60% { transform: translateY(20px) rotate(4deg); }
          75% { transform: translateY(-20px) rotate(-1deg); }
          90% { transform: translateY(10px) rotate(2deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        @keyframes walk-in-left {
          0% { left: -50%; }
          100% { left: 5%; }
        }
        @keyframes fill-map {
          0% { clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%); }
          100% { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
        }
        @keyframes pop-in-delayed {
          0%, 80% { opacity: 0; transform: scale(0); }
          90% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes pop-in-delayed-flag {
          0%, 80% { opacity: 0; transform: translate(-50%, -50%) scale(0) rotate(-45deg); }
          90% { opacity: 1; transform: translate(-50%, -50%) scale(1.1) rotate(-45deg); }
          100% { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(-45deg); }
        }
      `}</style>
    </div>
  );
};

export default TimelineGame;
