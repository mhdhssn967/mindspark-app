import React from 'react';
import useStore from '../../store/useStore';
import { Star } from 'lucide-react';

const ScoreBoard = () => {
  const score = useStore((state) => state.score);

  return (
    <div className="flex items-center gap-2 text-2xl font-display font-bold text-[#3D3752]">
      <Star className="w-8 h-8 fill-[#2BC8B7] text-[#2BC8B7]" />
      <span>{score}</span>
    </div>
  );
};

export default ScoreBoard;
