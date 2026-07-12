import React, { useEffect, useState } from 'react';
import useStore from '../../store/useStore';
import { Clock } from 'lucide-react';

const Timer = ({ initialTime = 60, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const gameState = useStore((state) => state.gameState);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    
    if (timeLeft <= 0) {
      if (onTimeUp) onTimeUp();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, gameState, onTimeUp]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="flex items-center gap-2 text-2xl font-display font-bold text-[#3D3752]">
      <Clock className="w-8 h-8 text-[#FF6B6B]" />
      <span className="tracking-widest">{formatTime(timeLeft)}</span>
    </div>
  );
};

export default Timer;
