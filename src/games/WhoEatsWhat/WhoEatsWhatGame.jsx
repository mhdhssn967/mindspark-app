import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useStore from '../../store/useStore';
import { RotateCcw, Home, PartyPopper } from 'lucide-react';
import Confetti from 'react-confetti';
import useSound from 'use-sound';

import correctSoundFile from '../../assets/sounds/correct.mp3';
import wrongSoundFile from '../../assets/sounds/wrong.mp3';

import parrotImg from '../../assets/evs/Winged Buddies/ecosystem/parrot.svg';
import kingfisherImg from '../../assets/evs/Winged Buddies/ecosystem/kingfisher.svg';
import woodpeckerImg from '../../assets/evs/Winged Buddies/ecosystem/woodpecker.svg';
import mynaImg from '../../assets/evs/Winged Buddies/ecosystem/groundbird2.svg';
import storkImg from '../../assets/evs/Winged Buddies/ecosystem/stork.svg';
import fishowlImg from '../../assets/evs/Winged Buddies/ecosystem/fishowl.svg';
import barnowlImg from '../../assets/evs/Winged Buddies/ecosystem/barnowl.webp';
import forestowlImg from '../../assets/evs/Winged Buddies/ecosystem/forestowl.svg';

const FOOD_TYPES = {
  GRAINS: { id: 'GRAINS', label: 'Grains', icon: '🌾', bgColor: 'bg-yellow-100', textColor: 'text-yellow-700' },
  FISH: { id: 'FISH', label: 'Fish', icon: '🐟', bgColor: 'bg-blue-100', textColor: 'text-blue-700' },
  INSECTS: { id: 'INSECTS', label: 'Insects & Worms', icon: '🐛', bgColor: 'bg-green-100', textColor: 'text-green-700' },
  GRASS_SEEDS: { id: 'GRASS_SEEDS', label: 'Grass Seeds', icon: '🌿', bgColor: 'bg-emerald-100', textColor: 'text-emerald-700' },
  PREY: { id: 'PREY', label: 'Prey (Water Animals)', icon: '🐸', bgColor: 'bg-cyan-100', textColor: 'text-cyan-700' },
  SMALL_CREATURES: { id: 'SMALL_CREATURES', label: 'Small Creatures', icon: '🦎', bgColor: 'bg-orange-100', textColor: 'text-orange-700' },
  MICE: { id: 'MICE', label: 'Mice & Bandicoots', icon: '🐁', bgColor: 'bg-stone-100', textColor: 'text-stone-700' },
};

const BIRD_DATA = {
  PARROT: { id: 'PARROT', name: 'Parrot', image: parrotImg, eats: 'GRAINS', fact: 'Parrots eat grains and seeds.' },
  KINGFISHER: { id: 'KINGFISHER', name: 'Kingfisher', image: kingfisherImg, eats: 'FISH', fact: 'Kingfishers catch fish.', isSprite: true, spriteSize: '603% 200%' },
  WOODPECKER: { id: 'WOODPECKER', name: 'Woodpecker', image: woodpeckerImg, eats: 'INSECTS', fact: 'Woodpeckers eat insects and worms.' },
  MYNA: { id: 'MYNA', name: 'Myna', image: mynaImg, eats: 'GRASS_SEEDS', fact: 'Mynas eat grass seeds and grains.' },
  STORK: { id: 'STORK', name: 'Stork', image: storkImg, eats: 'PREY', fact: 'Storks hunt prey in water-rich places.' },
  FISH_OWL: { id: 'FISH_OWL', name: 'Fish Owl', image: fishowlImg, eats: 'FISH', fact: 'Fish Owls hunt fish.', isSprite: true, spriteSize: '600% 100%' },
  BARN_OWL: { id: 'BARN_OWL', name: 'Barn Owl', image: barnowlImg, eats: 'MICE', fact: 'Barn Owls eat mice and bandicoots.' },
  FOREST_OWL: { id: 'FOREST_OWL', name: 'Forest Owl', image: forestowlImg, eats: 'SMALL_CREATURES', fact: 'Forest Owls eat small creatures.' },
};

const ROUNDS = [
  {
    id: 1,
    birds: [BIRD_DATA.PARROT, BIRD_DATA.KINGFISHER, BIRD_DATA.WOODPECKER],
    foods: [FOOD_TYPES.GRAINS, FOOD_TYPES.FISH, FOOD_TYPES.INSECTS]
  },
  {
    id: 2,
    birds: [BIRD_DATA.MYNA, BIRD_DATA.STORK, BIRD_DATA.FISH_OWL, BIRD_DATA.WOODPECKER],
    foods: [FOOD_TYPES.GRASS_SEEDS, FOOD_TYPES.PREY, FOOD_TYPES.FISH, FOOD_TYPES.INSECTS]
  },
  {
    id: 3,
    birds: [BIRD_DATA.FOREST_OWL, BIRD_DATA.BARN_OWL, BIRD_DATA.STORK, BIRD_DATA.KINGFISHER, BIRD_DATA.PARROT],
    foods: [FOOD_TYPES.SMALL_CREATURES, FOOD_TYPES.MICE, FOOD_TYPES.PREY, FOOD_TYPES.FISH, FOOD_TYPES.GRAINS]
  }
];

const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);

export default function WhoEatsWhatGame() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [matchedBirds, setMatchedBirds] = useState([]);
  const [score, setScore] = useState(0);
  const [showFact, setShowFact] = useState(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [activeFoods, setActiveFoods] = useState([]);
  
  const navigate = useNavigate();
  const { setGameState } = useStore();

  const [playCorrect] = useSound(correctSoundFile, { volume: 0.8 });
  const [playWrong] = useSound(wrongSoundFile, { volume: 0.5 });

  useEffect(() => {
    if (roundIdx < ROUNDS.length) {
      setActiveFoods(shuffle(ROUNDS[roundIdx].foods));
      setMatchedBirds([]);
    }
  }, [roundIdx]);

  const handleDrop = (birdId, foodId) => {
    const bird = ROUNDS[roundIdx].birds.find(b => b.id === birdId);
    if (bird && bird.eats === foodId) {
      playCorrect();
      setMatchedBirds(prev => [...prev, birdId]);
      setScore(s => s + 10);
      setShowFact(bird.fact);
      setTimeout(() => setShowFact(null), 2500);
      
      if (matchedBirds.length + 1 === ROUNDS[roundIdx].birds.length) {
        setTimeout(() => {
          if (roundIdx + 1 < ROUNDS.length) {
            setRoundIdx(r => r + 1);
          } else {
            setIsGameOver(true);
          }
        }, 3000);
      }
      return true;
    }
    playWrong();
    return false;
  };

  if (isGameOver) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <Confetti recycle={false} numberOfPieces={300} />
        <h1 className="ms-title flex gap-3 text-5xl">AMAZING BIRDWATCHER! <PartyPopper className="w-12 h-12 text-accent"/></h1>
        <div className="ms-card p-10 text-center scale-110 shadow-xl">
          <p className="ms-subtitle text-2xl">Final Score: {score}</p>
          <p className="mt-4 text-xl font-bold text-[#3D3752]">You matched all the birds perfectly!</p>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={() => { setRoundIdx(0); setScore(0); setIsGameOver(false); }} className="ms-btn ms-btn-primary">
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

  const currentRound = ROUNDS[roundIdx];
  if (!currentRound) return null;

  return (
    <div className="w-full h-full flex flex-col p-8">
      <div className="flex justify-between items-center bg-white/80 rounded-[32px] p-6 shadow-sm mb-6 border-4 border-white/50">
        <div className="flex flex-col">
          <h1 className="ms-title text-4xl">WHO EATS WHAT?</h1>
          <p className="ms-subtitle text-xl">Match each bird with the food it eats!</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="text-2xl font-bold text-[#3D3752] bg-white px-6 py-2 rounded-full shadow-sm">Score: {score}</div>
           <div className="text-lg font-bold text-accent">Round {roundIdx + 1} / {ROUNDS.length}</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8 relative">
        {showFact && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-6 rounded-[32px] shadow-2xl z-50 border-4 border-accent text-2xl font-bold text-[#3D3752] text-center"
          >
            🎉 Correct! <br/> <span className="text-xl font-normal">{showFact}</span>
          </motion.div>
        )}

        {/* Birds Section */}
        <div className="flex-none flex flex-wrap justify-center gap-4">
          {currentRound.birds.map(bird => {
            const isMatched = matchedBirds.includes(bird.id);
            return (
              <div 
                key={bird.id} 
                id={`bird-${bird.id}`}
                className={`relative flex flex-col items-center justify-center px-8 py-6 rounded-[32px] border-4 transition-all ${isMatched ? 'border-accent bg-accent/10 shadow-lg' : 'border-white bg-white/60 shadow-sm'}`}
              >
                {bird.isSprite ? (
                  <div 
                    className={`w-48 h-48 filter drop-shadow-md ${isMatched ? 'scale-110' : ''} transition-transform`}
                    style={{ 
                      backgroundImage: `url("${bird.image}")`, 
                      backgroundSize: bird.spriteSize, 
                      backgroundPosition: '0% 0%', 
                      backgroundRepeat: 'no-repeat'
                    }}
                  />
                ) : (
                  <img src={bird.image} alt={bird.name} className={`h-48 w-48 object-contain filter drop-shadow-md ${isMatched ? 'scale-110' : ''} transition-transform`} />
                )}
                <span className="mt-4 font-display text-3xl text-[#3D3752]">{bird.name}</span>
                {isMatched && <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent rounded-full border-4 border-white flex items-center justify-center text-white text-xl shadow-lg">✓</div>}
              </div>
            )
          })}
        </div>

        {/* Foods Section */}
        <div className="flex-1 flex flex-wrap items-center justify-center gap-6">
           {activeFoods.map(food => {
             const isMatched = matchedBirds.some(bid => currentRound.birds.find(b => b.id === bid)?.eats === food.id);
             if (isMatched) return <div key={food.id} className="w-48 h-24" />;

             return (
               <DraggableFood key={food.id} food={food} birds={currentRound.birds} onDrop={handleDrop} />
             )
           })}
        </div>
      </div>
    </div>
  );
}

function DraggableFood({ food, birds, onDrop }) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, zIndex: 50, cursor: 'grabbing' }}
      onDragEnd={(e, info) => {
        const point = { x: info.point.x, y: info.point.y };
        let matched = false;
        for (const bird of birds) {
          const el = document.getElementById(`bird-${bird.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom) {
              matched = onDrop(bird.id, food.id);
              break;
            }
          }
        }
      }}
      className={`flex items-center gap-4 px-6 py-4 rounded-[32px] border-4 border-white shadow-lg cursor-grab ${food.bgColor}`}
    >
      <span className="text-5xl filter drop-shadow-sm">{food.icon}</span>
      <span className={`text-2xl font-bold ${food.textColor}`}>{food.label}</span>
    </motion.div>
  );
}
