import React, { useEffect, useState } from 'react';
import useStore from './store/useStore';
import ChameleonCatchGame from './games/ChameleonCatch';
import MathRunnerGame from './games/MathRunner';
import Timer from './components/common/Timer';
import ScoreBoard from './components/common/ScoreBoard';
import CurriculumMenu from './components/navigation/CurriculumMenu';
import { 
  Calculator, Microscope, Brain, Rocket, Star, Lightbulb, 
  Palette, BookOpen, Puzzle, Cloud, Sparkles, RotateCcw, Home, PartyPopper 
} from 'lucide-react';

import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

import IndiaMapGame from './games/IndiaMapGame';
import TimelineGame from './games/TimelineGame';
import MatchmakingGame from './games/MatchmakingGame';
import BirdIdentifierGame from './games/BirdIdentifier/BirdIdentifierGame';
import BirdEcosystemGame from './games/BirdEcosystem/BirdEcosystemGame';
import WhoEatsWhatGame from './games/WhoEatsWhat/WhoEatsWhatGame';
import WhoseNestGame from './games/WhoseNest/WhoseNestGame';

// ---------------------------------------------------------------------------
// MindSpark — kid-friendly redesign
// Palette: sky #EAF6FF, cream #FFF9EE, sun #FFC64B, coral #FF6B6B,
//          mint #3FC7BA, grape #9B7EDE, ink #3D3752
// Display face: "Baloo 2" (bubbly, rounded) · Body face: "Nunito"
// Signature element: "Buddy" — a round, curly-haired mascot who blinks,
// to the game state, plus a slow drift of sticker-shapes in the sky.
// ---------------------------------------------------------------------------

const FontLoader = () => {
  useEffect(() => {
    if (document.getElementById('mindspark-fonts')) return;
    const link = document.createElement('link');
    link.id = 'mindspark-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@500;700;800&display=swap';
    document.head.appendChild(link);
  }, []);
  return null;
};

// Drifting shapes for the sky background — a mix of bright colors
const SkyDrift = () => (
  <div className="ms-sky-drift" aria-hidden="true">
    <span className="ms-drift flex items-center justify-center" style={{ left: '8%', top: '14%', animationDelay: '0s', color: '#FFC633' }}><Star fill="currentColor" className="w-8 h-8" /></span>
    <span className="ms-drift flex items-center justify-center drop-shadow-sm" style={{ left: '78%', top: '10%', animationDelay: '1.2s' }}><Cloud fill="currentColor" className="w-12 h-12 text-white" /></span>
    <span className="ms-drift flex items-center justify-center" style={{ left: '86%', top: '58%', animationDelay: '2.4s', color: '#FF6B6B' }}><Sparkles className="w-8 h-8" /></span>
    <span className="ms-drift flex items-center justify-center drop-shadow-sm" style={{ left: '4%', top: '62%', animationDelay: '0.6s' }}><Cloud fill="currentColor" className="w-12 h-12 text-white" /></span>
    <span className="ms-drift flex items-center justify-center" style={{ left: '48%', top: '6%', animationDelay: '1.8s', color: '#2BC8B7' }}><Sparkles className="w-8 h-8" /></span>
    <span className="ms-drift flex items-center justify-center" style={{ left: '32%', top: '88%', animationDelay: '1.5s', color: '#9B7EDE' }}><Star fill="currentColor" className="w-8 h-8" /></span>
    <span className="ms-drift ms-circle" style={{ left: '22%', top: '82%', animationDelay: '0.9s', background: '#8B5CF6' }} />
    <span className="ms-drift ms-circle" style={{ left: '64%', top: '78%', animationDelay: '2.1s', background: '#FF8A50' }} />
    <span className="ms-drift ms-circle" style={{ left: '92%', top: '32%', animationDelay: '1.7s', background: '#2BC8B7' }} />
  </div>
);

const ConfettiPiece = () => {
  const pieces = Array.from({ length: 24 });
  const colors = ['#FFC64B', '#FF6B6B', '#3FC7BA', '#9B7EDE', '#5FBB6C'];
  return (
    <div className="ms-confetti" aria-hidden="true">
      {pieces.map((_, i) => (
        <span
          key={i}
          className="ms-confetti-piece"
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 8) * 0.15}s`,
            transform: `rotate(${(i * 53) % 360}deg)`,
          }}
        />
      ))}
    </div>
  );
};

// Fun floating texts and icons for the homescreen
const FloatingDecorations = () => {
  const ui1 = new URL('./assets/uiimages/1.webp', import.meta.url).href;
  const ui2 = new URL('./assets/uiimages/2.webp', import.meta.url).href;
  const ui3 = new URL('./assets/uiimages/3.webp', import.meta.url).href;
  const ui4 = new URL('./assets/uiimages/4.webp', import.meta.url).href;
  const ui5 = new URL('./assets/uiimages/5.webp', import.meta.url).href;
  const ui6 = new URL('./assets/uiimages/6.webp', import.meta.url).href;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 6 UI Images of Kids Playing */}
      <img src={ui1} alt="" className="absolute left-[4%] top-[10%] w-40 h-40 object-cover rounded-[40px] border-4 border-white shadow-lg ms-float-badge" style={{ animationDelay: '0.2s', animationDuration: '8s' }} />
      <img src={ui2} alt="" className="absolute right-[5%] top-[8%] w-36 h-36 object-cover rounded-[36px] border-4 border-white shadow-lg ms-float-badge" style={{ animationDelay: '1.4s', animationDuration: '7s' }} />
      <img src={ui3} alt="" className="absolute left-[5%] bottom-[12%] w-48 h-48 object-cover rounded-[48px] border-4 border-white shadow-lg ms-float-badge" style={{ animationDelay: '2.5s', animationDuration: '9s' }} />
      <img src={ui4} alt="" className="absolute right-[6%] bottom-[18%] w-44 h-44 object-cover rounded-[44px] border-4 border-white shadow-lg ms-float-badge" style={{ animationDelay: '0.8s', animationDuration: '8.5s' }} />
      <img src={ui5} alt="" className="absolute left-[25%] bottom-[4%] w-32 h-32 object-cover rounded-[32px] border-4 border-white shadow-lg ms-bob" style={{ animationDelay: '1.2s' }} />
      <img src={ui6} alt="" className="absolute right-[28%] top-[6%] w-36 h-36 object-cover rounded-[36px] border-4 border-white shadow-lg ms-wiggle" style={{ animationDelay: '0s' }} />

      {/* Floating badges */}
      <div className="ms-float-badge absolute left-[18%] top-[25%]" style={{ animationDelay: '0s', animationDuration: '6s' }}>
        <div className="bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-[#FFC633] text-[#E0A62E] font-display text-2xl -rotate-12 flex items-center gap-3">
          <span>Math & Logic!</span> <Calculator className="w-8 h-8 text-[#E0A62E]" strokeWidth={3} />
        </div>
      </div>
      
      <div className="ms-float-badge absolute right-[20%] top-[28%]" style={{ animationDelay: '1.5s', animationDuration: '7s' }}>
        <div className="bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-[#FF6B6B] text-[#D8455A] font-display text-2xl rotate-12 flex items-center gap-3">
          <Microscope className="w-8 h-8 text-[#D8455A]" strokeWidth={3} /> <span>Science Fun!</span>
        </div>
      </div>

      <div className="ms-float-badge absolute left-[22%] bottom-[25%]" style={{ animationDelay: '0.8s', animationDuration: '6.5s' }}>
        <div className="bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-[#2BC8B7] text-[#229E91] font-display text-2xl rotate-6 flex items-center gap-3">
          <span>Brain Games!</span> <Brain className="w-8 h-8 text-[#229E91]" strokeWidth={3} />
        </div>
      </div>

      <div className="ms-float-badge absolute right-[22%] bottom-[8%]" style={{ animationDelay: '2.2s', animationDuration: '5.5s' }}>
        <div className="bg-white/90 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-[#9B7EDE] text-[#7C5EC2] font-display text-2xl -rotate-6 flex items-center gap-3">
          <Rocket className="w-8 h-8 text-[#7C5EC2]" strokeWidth={3} /> <span>Ready to Learn?</span>
        </div>
      </div>

      {/* Small floating icons around */}
      <div className="absolute left-[12%] top-[45%] opacity-50 ms-bob text-[#FFC633]" style={{ animationDelay: '0.3s' }}>
        <Star fill="currentColor" className="w-12 h-12" />
      </div>
      <div className="absolute right-[10%] top-[50%] opacity-40 ms-bob text-[#FFC633]" style={{ animationDelay: '1.1s' }}>
        <Lightbulb fill="currentColor" className="w-14 h-14" />
      </div>
      <div className="absolute left-[35%] top-[12%] opacity-30 ms-bob text-[#FF6B6B]" style={{ animationDelay: '0.7s' }}>
        <Palette className="w-10 h-10" strokeWidth={2.5} />
      </div>
      <div className="absolute right-[30%] bottom-[12%] opacity-40 ms-float text-[#2BC8B7]" style={{ animationDelay: '2.5s' }}>
        <BookOpen className="w-12 h-12" strokeWidth={2.5} />
      </div>
      <div className="absolute left-[50%] top-[8%] opacity-30 ms-wiggle text-[#9B7EDE]" style={{ animationDelay: '0s' }}>
        <Puzzle className="w-8 h-8" strokeWidth={3} />
      </div>
    </div>
  );
};

const HomeView = () => {
  const { gameState, setGameState } = useStore();
  const [pressed, setPressed] = useState(false);
  
  return (
    <>
      <main className="ms-main ms-main-padded">
        {gameState === 'MENU' && <FloatingDecorations />}
        
        {gameState === 'MENU' && (
          <div className="ms-card ms-menu-card ms-pop-in relative z-10 mt-10">
            <div className="ms-tape ms-tape-left" />
            <div className="ms-tape ms-tape-right" />

            <img 
              src="/logo.webp?v=3" 
              alt="MindSpark Logo" 
              className="w-72 max-w-[80%] mx-auto mb-4 drop-shadow-md" 
            />

            <button
              onMouseDown={() => setPressed(true)}
              onMouseUp={() => setPressed(false)}
              onMouseLeave={() => setPressed(false)}
              onClick={() => {
                if (document.documentElement.requestFullscreen) {
                  document.documentElement.requestFullscreen().catch((err) => {
                    console.warn(`Error attempting to enable fullscreen: ${err.message}`);
                  });
                }
                setGameState('SELECT_CLASS');
              }}
              className={`ms-btn ms-btn-primary ${pressed ? 'ms-btn-pressed' : ''}`}
            >
              <span>Let's Play</span>
              <span className="ms-btn-icon flex items-center justify-center"><Rocket className="w-6 h-6" strokeWidth={3} /></span>
            </button>
          </div>
        )}

        {['SELECT_CLASS', 'SELECT_SUBJECT', 'SELECT_CHAPTER', 'SELECT_SECTION'].includes(gameState) && (
          <div className="ms-card ms-menu-frame ms-pop-in">
            <CurriculumMenu />
          </div>
        )}
      </main>
    </>
  );
};

const GamePlayView = () => {
  const { gameState, setGameState, currentGame, resetGame } = useStore();
  const navigate = useNavigate();

  const handleTimeUp = () => {
    setGameState('GAME_OVER');
  };

  const goHome = () => {
    setGameState('MENU');
    navigate('/');
  };

  const renderGame = () => {
    switch (currentGame) {
      case 'ChameleonCatch':
        return <ChameleonCatchGame />;
      case 'MathRunner':
        return <MathRunnerGame />;
      case 'IndiaMap':
        return <IndiaMapGame />;
      case 'TimelineGame':
        return <TimelineGame />;
      case 'MatchmakingGame':
        return <MatchmakingGame />;
      case 'BirdIdentifier':
        return <BirdIdentifierGame />;
      case 'BirdEcosystem':
        return <BirdEcosystemGame />;
      case 'WhoEatsWhat':
        return <WhoEatsWhatGame />;
      case 'WhoseNest':
        return <WhoseNestGame />;
      default:
        return (
          <div className="ms-card px-10 py-8 text-center">
            <p className="text-2xl" style={{ color: '#3D3752', fontFamily: "'Nunito', sans-serif" }}>
              Hmm, we couldn't find that game. 🔍
            </p>
          </div>
        );
    }
  };

  return (
    <>
      <div className="absolute top-8 left-8 z-50">
        <button 
          onClick={goHome}
          className="w-14 h-14 bg-[#FFF9EE] rounded-full flex items-center justify-center border-2 border-[#FFC64B] shadow-sm hover:scale-110 active:scale-95 transition-all text-[#FF9F43]"
        >
          <Home className="w-8 h-8" strokeWidth={3} />
        </button>
      </div>

      {gameState === 'PLAYING' && currentGame !== 'BirdIdentifier' && currentGame !== 'BirdEcosystem' && currentGame !== 'WhoEatsWhat' && currentGame !== 'WhoseNest' && (
        <div className={`ms-hud absolute top-8 z-50 ${currentGame === 'ChameleonCatch' ? 'left-[88px] flex-row-reverse' : 'right-8'}`}>
          {currentGame !== 'IndiaMap' && currentGame !== 'TimelineGame' && currentGame !== 'MatchmakingGame' && currentGame !== 'ChameleonCatch' && (
            <div className="ms-hud-pill ms-hud-timer">
              <Timer initialTime={60} onTimeUp={handleTimeUp} />
            </div>
          )}
          <div className="ms-hud-pill ms-hud-score">
            <ScoreBoard />
          </div>
        </div>
      )}

      <main className="ms-main">
        {gameState === 'PLAYING' && renderGame()}

        {gameState === 'GAME_OVER' && (
          <div className="ms-card ms-menu-card ms-pop-in" style={{ position: 'relative', overflow: 'hidden' }}>
            <ConfettiPiece />
            <img 
              src="/logo.webp?v=3" 
              alt="MindSpark Logo" 
              className="w-48 max-w-[60%] mx-auto mb-4 drop-shadow-md" 
            />
            <h1 className="ms-title ms-title-timeup flex justify-center items-center gap-3">Time's Up! <PartyPopper className="w-10 h-10 text-accent" strokeWidth={2.5} /></h1>
            <p className="ms-subtitle">Great job! Here's how you did:</p>

            <div className="ms-scoreboard-wrap flex justify-center">
              <div className="ms-hud-pill ms-hud-score bg-white scale-125 my-4 shadow-md">
                <ScoreBoard />
              </div>
            </div>

            <div className="ms-btn-row">
              <button
                onClick={() => resetGame()}
                className="ms-btn ms-btn-primary"
              >
                <span>Play Again</span>
                <span className="ms-btn-icon flex items-center justify-center"><RotateCcw className="w-6 h-6" strokeWidth={3} /></span>
              </button>
              <button
                onClick={goHome}
                className="ms-btn ms-btn-secondary"
              >
                <span>Back to Menu</span>
                <span className="ms-btn-icon flex items-center justify-center"><Home className="w-6 h-6" strokeWidth={3} /></span>
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

const App = () => {
  const { gameState } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Sync React Router path with Zustand gameState
    if ((gameState === 'PLAYING' || gameState === 'GAME_OVER') && location.pathname !== '/gameplay') {
      navigate('/gameplay');
    } else if (gameState !== 'PLAYING' && gameState !== 'GAME_OVER' && location.pathname === '/gameplay') {
      navigate('/');
    }
  }, [gameState, navigate, location.pathname]);

  return (
    <div className="ms-root">
      <FontLoader />
      <style>{MINDSPARK_STYLES}</style>
      <SkyDrift />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/gameplay" element={<GamePlayView />} />
      </Routes>
    </div>
  );
};

const MINDSPARK_STYLES = `
  .ms-root {
    width: 100vw;
    height: 100vh;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    font-family: 'Nunito', sans-serif;
    background: linear-gradient(180deg, #CDEBFF 0%, #EAF6FF 40%, #FFF3D6 100%);
  }

  /* ---------- Header ---------- */
  .ms-header {
    width: 100%;
    padding: 28px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 10;
  }
  .ms-logo { display: flex; align-items: center; gap: 14px; }
  .ms-logo-badge {
    width: 56px; height: 56px;
    border-radius: 18px;
    background: linear-gradient(135deg, #FF9F43, #FF6B6B);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 0 #D8455A, 0 10px 18px rgba(216, 69, 90, 0.35);
    animation: ms-wiggle 3.2s ease-in-out infinite;
  }
  .ms-logo-bolt { font-size: 26px; filter: drop-shadow(0 1px 1px rgba(0,0,0,0.2)); }
  .ms-logo-text {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 800;
    font-size: 34px;
    color: #3D3752;
    letter-spacing: 0.5px;
    text-shadow: 2px 2px 0 rgba(255,138,80,0.35);
  }

  .ms-hud { display: flex; gap: 14px; }
  .ms-hud-pill {
    background: #FFFFFF;
    border-radius: 999px;
    padding: 10px 22px;
    box-shadow: 0 5px 0 rgba(61,55,82,0.12), 0 8px 16px rgba(61,55,82,0.10);
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    color: #3D3752;
    display: flex;
    align-items: center;
  }
  .ms-hud-timer { border: 3px solid #FFC633; }
  .ms-hud-score { border: 3px solid #2BC8B7; }

  /* ---------- Sky decoration ---------- */
  .ms-sky-drift { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
  .ms-drift { position: absolute; opacity: 0.55; animation: ms-float 7s ease-in-out infinite; }
  .ms-star { font-size: 28px; color: #FFC64B; }
  .ms-cloud { font-size: 46px; color: #ffffff; text-shadow: 0 2px 8px rgba(148, 187, 233, 0.5); }
  .ms-circle {
    width: 18px; height: 18px; border-radius: 50%;
    background: #9B7EDE; display: block; opacity: 0.35;
  }

  /* ---------- Main / cards ---------- */
  .ms-main { flex: 1; width: 100%; display: flex; align-items: center; justify-content: center; position: relative; z-index: 5; }
  .ms-main-padded { padding: 0 20px 40px; }

  .ms-card {
    background: #FFFFFF;
    border-radius: 36px;
    border: 4px solid #FFFFFF;
    box-shadow: 0 14px 0 rgba(61,55,82,0.08), 0 22px 40px rgba(61,55,82,0.14);
    position: relative;
  }
  .ms-menu-card {
    padding: 56px 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
    max-width: 640px;
    text-align: center;
  }
  .ms-menu-frame { padding: 32px; }

  .ms-tape {
    position: absolute;
    top: -18px;
    width: 90px; height: 34px;
    background: repeating-linear-gradient(135deg, #FFE29A, #FFE29A 6px, #FFD873 6px, #FFD873 12px);
    opacity: 0.85;
    border-radius: 4px;
    box-shadow: 0 3px 6px rgba(0,0,0,0.08);
  }
  .ms-tape-left { left: 40px; transform: rotate(-8deg); }
  .ms-tape-right { right: 40px; transform: rotate(7deg); }

  .ms-pop-in { animation: ms-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both; }

  .ms-title {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 800;
    font-size: 46px;
    color: #3D3752;
    margin: 0;
    line-height: 1.15;
  }
  .ms-title-accent { color: #FF5A5A; }
  .ms-title-timeup { color: #8B5CF6; }

  .ms-subtitle {
    font-family: 'Nunito', sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: #6B647F;
    max-width: 420px;
    margin: 0;
  }

  .ms-scoreboard-wrap { transform: scale(1.25); margin: 6px 0; }

  /* ---------- Buttons ---------- */
  .ms-btn {
    font-family: 'Baloo 2', sans-serif;
    font-weight: 700;
    font-size: 24px;
    color: #ffffff;
    border: none;
    border-radius: 999px;
    padding: 18px 40px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: transform 0.12s ease, box-shadow 0.12s ease;
  }
  .ms-btn-icon { font-size: 22px; }
  .ms-btn-primary {
    background: linear-gradient(135deg, #5FD98A, #3FBF6D);
    box-shadow: 0 7px 0 #2E9A54, 0 12px 20px rgba(63,191,109,0.35);
  }
  .ms-btn-secondary {
    background: linear-gradient(135deg, #B39CF0, #9B7EDE);
    box-shadow: 0 7px 0 #7C5EC2, 0 12px 20px rgba(155,126,222,0.35);
  }
  .ms-btn:hover { transform: translateY(-2px) scale(1.03); }
  .ms-btn:active, .ms-btn-pressed {
    transform: translateY(4px) scale(0.98);
    box-shadow: 0 2px 0 #2E9A54, 0 4px 10px rgba(63,191,109,0.3);
  }
  .ms-btn-row { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }

  /* ---------- Confetti ---------- */
  .ms-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .ms-confetti-piece {
    position: absolute;
    top: -20px;
    width: 10px; height: 16px;
    border-radius: 2px;
    animation: ms-confetti-fall 3.2s linear infinite;
  }

  /* ---------- Keyframes ---------- */
  @keyframes ms-float {
    0%, 100% { transform: translateY(0) translateX(0); }
    50% { transform: translateY(-18px) translateX(6px); }
  }
  @keyframes ms-wiggle {
    0%, 100% { transform: rotate(-4deg); }
    50% { transform: rotate(4deg); }
  }
  @keyframes ms-pop {
    0% { opacity: 0; transform: scale(0.85) translateY(16px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes ms-bob {
    0%, 100% { transform: translateY(0) rotate(-2deg); }
    50% { transform: translateY(-14px) rotate(2deg); }
  }
  @keyframes ms-cheer {
    0%, 100% { transform: translateY(0) rotate(-6deg); }
    50% { transform: translateY(-22px) rotate(6deg); }
  }
  @keyframes ms-float-badge {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-15px) scale(1.05); }
  }
  .ms-float-badge { animation: ms-float-badge ease-in-out infinite; }
  @keyframes ms-blink {
    0%, 88%, 100% { transform: scaleY(1); }
    92% { transform: scaleY(0.1); }
  }
  @keyframes ms-smile {
    0%, 100% { transform: scaleX(1) scaleY(1); }
    50% { transform: scaleX(1.06) scaleY(1.1); }
  }
  @keyframes ms-leg-sway {
    0%, 100% { transform: rotate(-2.5deg); }
    50% { transform: rotate(2.5deg); }
  }
  @keyframes ms-confetti-fall {
    0% { top: -20px; opacity: 1; }
    100% { top: 105%; opacity: 0.9; }
  }

  @media (prefers-reduced-motion: reduce) {
    .ms-drift, .ms-logo-badge, .ms-confetti-piece, .ms-pop-in {
      animation: none !important;
    }
  }

  @media (max-width: 640px) {
    .ms-menu-card { padding: 36px 24px; }
    .ms-title { font-size: 34px; }
    .ms-logo-text { font-size: 24px; }
  }
`;

export default App;