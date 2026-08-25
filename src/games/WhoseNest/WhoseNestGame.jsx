import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useStore from '../../store/useStore';
import { RotateCcw, Home, PartyPopper, Check } from 'lucide-react';
import Confetti from 'react-confetti';
import { birdDetails } from '../BirdEcosystem/birdDetails';

const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

export default function WhoseNestGame() {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedBird, setSelectedBird] = useState(null);
  const [showFact, setShowFact] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  
  const navigate = useNavigate();
  const { setGameState } = useStore();

  useEffect(() => {
    // Filter birds that actually have a nestImage and nestFacts
    const validBirds = birdDetails.filter(b => b.nestImage && b.nestFacts && b.nestFacts.length > 0);
    
    // Select 5 random birds for the quiz
    const shuffledBirds = shuffle(validBirds).slice(0, 5);
    
    const generatedQuestions = shuffledBirds.map(targetBird => {
      // Generate 3 random wrong options
      const others = validBirds.filter(b => b.name !== targetBird.name);
      const wrongOptions = shuffle(others).slice(0, 3);
      const allOptions = shuffle([targetBird, ...wrongOptions]);
      
      return {
        target: targetBird,
        options: allOptions
      };
    });
    
    setQuestions(generatedQuestions);
  }, []);

  const handleSelect = (bird) => {
    if (selectedBird) return; // Prevent double clicks
    setSelectedBird(bird);
    
    const currentQ = questions[currentIdx];
    if (bird.name === currentQ.target.name) {
      setScore(s => s + 20);
    }
    
    setShowFact(true);
  };

  const handleNext = () => {
    setShowFact(false);
    setSelectedBird(null);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(i => i + 1);
    } else {
      setIsGameOver(true);
    }
  };

  if (questions.length === 0) return null;

  if (isGameOver) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <Confetti recycle={false} numberOfPieces={300} />
        <h1 className="ms-title flex gap-3 text-5xl">AMAZING NEST EXPERT! <PartyPopper className="w-12 h-12 text-accent"/></h1>
        <div className="ms-card p-10 text-center scale-110 shadow-xl">
          <p className="ms-subtitle text-2xl">Final Score: {score}</p>
          <p className="mt-4 text-xl font-bold text-[#3D3752]">
            {score === 100 ? "Perfect score! You know all your nests!" : "Great job exploring the nests!"}
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={() => { 
                setCurrentIdx(0); 
                setScore(0); 
                setIsGameOver(false); 
                setQuestions(shuffle(questions)); 
              }} 
              className="ms-btn ms-btn-primary"
            >
               Play Again <RotateCcw className="w-5 h-5 ml-2" />
            </button>
            <button onClick={() => { setGameState('MENU'); navigate('/'); }} className="ms-btn ms-btn-secondary">
               Main Menu <Home className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const isCorrect = selectedBird?.name === currentQ.target.name;

  return (
    <div className="w-full h-full flex flex-col p-8">
      <div className="flex justify-between items-center bg-white/80 rounded-[32px] p-6 shadow-sm mb-6 border-4 border-white/50 shrink-0">
        <div className="flex flex-col">
          <h1 className="ms-title text-4xl">WHOSE NEST IS THIS?</h1>
          <p className="ms-subtitle text-xl">Look at the nest and the hint to identify the builder!</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="text-2xl font-bold text-[#3D3752] bg-white px-6 py-2 rounded-full shadow-sm">Score: {score}</div>
           <div className="text-lg font-bold text-accent">Round {currentIdx + 1} / {questions.length}</div>
        </div>
      </div>

      <div className="flex-1 flex gap-8 relative">
        {/* Left Side: Nest and Clue */}
        <div className="flex-1 flex flex-col items-center justify-center bg-white/60 rounded-[32px] border-4 border-white shadow-sm p-8">
          <img 
            src={currentQ.target.nestImage} 
            alt="Nest" 
            className="w-[480px] h-[480px] object-cover rounded-[32px] shadow-lg border-4 border-white mb-6"
          />
          <div className="bg-yellow-50 text-yellow-800 px-6 py-4 rounded-[24px] border-2 border-yellow-200 text-xl font-bold text-center">
            💡 Hint: {currentQ.target.nestFacts[0]}
          </div>
        </div>

        {/* Right Side: Options and Feedback */}
        <div className="flex-1 flex flex-col gap-4 justify-center">
          <AnimatePresence mode="wait">
            {!showFact ? (
              <motion.div 
                key="options" 
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-2 gap-4"
              >
                {currentQ.options.map(bird => (
                  <button 
                    key={bird.name} 
                    onClick={() => handleSelect(bird)}
                    className="ms-card p-6 rounded-[32px] shadow-sm hover:scale-105 active:scale-95 transition-all text-2xl font-display text-[#3D3752] border-4 border-white hover:border-accent"
                  >
                    {bird.name}
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="feedback" 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className={`ms-card p-8 rounded-[32px] border-4 ${isCorrect ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'}`}
              >
                <h2 className={`text-4xl font-display mb-4 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? 'Correct! 🎉' : 'Oops! 🙈'}
                </h2>
                <p className="text-2xl font-bold text-[#3D3752] mb-6">
                  {isCorrect ? `Yes, it's a ${currentQ.target.name}'s nest!` : `Actually, it's a ${currentQ.target.name}'s nest.`}
                </p>
                <div className="space-y-3">
                  {currentQ.target.nestFacts.slice(1).map((fact, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-lg font-semibold text-[#3D3752]">
                       <Check className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                       <span>{fact}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={handleNext}
                  className="mt-8 w-full ms-btn ms-btn-primary"
                >
                  Next Nest ➔
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
