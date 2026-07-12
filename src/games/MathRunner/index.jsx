import React, { useState, useEffect } from 'react';
import useStore from '../../store/useStore';
import { getRandomQuestion, checkAnswer } from './logic';
import { motion } from 'framer-motion';

const MathRunnerGame = () => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const { addScore } = useStore();

  useEffect(() => {
    setCurrentQuestion(getRandomQuestion());
  }, []);

  const handleAnswer = (option) => {
    if (checkAnswer(currentQuestion, option)) {
      addScore(10);
      // Play success sound/animation
    } else {
      // Play error sound/animation
    }
    setCurrentQuestion(getRandomQuestion());
  };

  if (!currentQuestion) return null;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-12">
      <div className="glass-panel px-20 py-16 transform transition-transform">
        <h2 className="text-7xl font-display font-black text-textDark text-center tracking-tight">
          {currentQuestion.question} = <span className="text-primary">?</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {currentQuestion.options.map((option, idx) => (
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95, y: 0 }}
            key={idx}
            onClick={() => handleAnswer(option)}
            className="w-48 h-48 rounded-3xl bg-surface text-6xl font-display font-bold text-textDark shadow-soft-3d flex items-center justify-center hover:text-primary transition-colors duration-200 border border-white"
          >
            {option}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default MathRunnerGame;
