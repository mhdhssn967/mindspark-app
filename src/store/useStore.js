import { create } from 'zustand';

const useStore = create((set) => ({
  score: 0,
  gameState: 'MENU', // MENU, SELECT_CLASS, SELECT_SUBJECT, SELECT_CHAPTER, SELECT_SECTION, PLAYING, GAME_OVER
  currentGame: null,

  currentClass: null,
  currentSubject: null,
  currentChapter: null,
  currentSection: null,
  
  setScore: (score) => set({ score }),
  addScore: (points) => set((state) => ({ score: state.score + points })),
  setGameState: (gameState) => set({ gameState }),
  setCurrentGame: (currentGame) => set({ currentGame }),
  
  setClass: (classId) => set({ currentClass: classId, gameState: 'SELECT_SUBJECT' }),
  setSubject: (subjectId) => set({ currentSubject: subjectId, gameState: 'SELECT_CHAPTER' }),
  setChapter: (chapterId) => set({ currentChapter: chapterId, gameState: 'SELECT_SECTION' }),
  setSection: (sectionId, gameId) => set({ 
    currentSection: sectionId, 
    currentGame: gameId,
    gameState: gameId ? 'PLAYING' : 'MENU' 
  }),

  goBack: () => set((state) => {
    if (state.gameState === 'SELECT_SUBJECT') return { gameState: 'SELECT_CLASS', currentClass: null };
    if (state.gameState === 'SELECT_CHAPTER') return { gameState: 'SELECT_SUBJECT', currentSubject: null };
    if (state.gameState === 'SELECT_SECTION') return { gameState: 'SELECT_CHAPTER', currentChapter: null };
    if (state.gameState === 'PLAYING') return { gameState: 'SELECT_SECTION', currentGame: null };
    if (state.gameState === 'GAME_OVER') return { gameState: 'SELECT_SECTION', currentGame: null };
    return state;
  }),

  resetGame: () => set({ score: 0, gameState: 'PLAYING' }),
}));

export default useStore;
