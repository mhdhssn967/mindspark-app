import React from 'react';
import useStore from '../../store/useStore';
import { curriculum } from '../../data/curriculum';
import { ArrowLeft, Home, BookOpen, Calculator, Leaf } from 'lucide-react';

const getSubjectIcon = (iconStr) => {
  if (iconStr === '📚') return <BookOpen className="w-14 h-14 text-[#9B7EDE]" strokeWidth={2.5} />;
  if (iconStr === '🔢') return <Calculator className="w-14 h-14 text-[#FF6B6B]" strokeWidth={2.5} />;
  if (iconStr === '🌿') return <Leaf className="w-14 h-14 text-[#2BC8B7]" strokeWidth={2.5} />;
  return null;
};

const ClassCard = ({ id, title, onClick }) => {
  const imageNum = id.replace('class', '');
  const imageUrl = new URL(`../../assets/classimages/${imageNum}.png`, import.meta.url).href;
  return (
    <button 
      onClick={onClick}
      className="relative hover:scale-105 active:scale-95 transition-all duration-200 flex flex-col items-center justify-center group"
    >
      <div className="ms-card p-3 rounded-[32px] overflow-hidden bg-white hover:border-[#FFC633] transition-colors border-4">
        <img src={imageUrl} alt={title} className="w-full aspect-square object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300" />
      </div>
    </button>
  );
};

const Card = ({ title, icon, onClick, description }) => (
  <button 
    onClick={onClick}
    className="relative ms-card hover:scale-105 active:scale-95 transition-all duration-200 p-8 flex flex-col items-center justify-center gap-4 text-center overflow-hidden group border-4 hover:border-[#3FC7BA]"
  >
    {icon && <div className="drop-shadow-sm ms-bob group-hover:scale-110 transition-transform">{getSubjectIcon(icon)}</div>}
    <h3 className="text-3xl font-display text-[#3D3752] tracking-wide leading-tight">{title}</h3>
    {description && <p className="text-lg font-sans font-bold text-[#6B647F] leading-snug">{description}</p>}
  </button>
);

const CurriculumMenu = () => {
  const { 
    gameState, 
    currentClass, 
    currentSubject, 
    currentChapter,
    setClass,
    setSubject,
    setChapter,
    setSection,
    goBack
  } = useStore();

  const renderContent = () => {
    switch (gameState) {
      case 'SELECT_CLASS':
        return (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-5xl">
            {curriculum.classes.map(cls => (
              <ClassCard 
                key={cls.id} 
                id={cls.id}
                title={cls.title} 
                onClick={() => setClass(cls.id)} 
              />
            ))}
          </div>
        );
      case 'SELECT_SUBJECT':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
            {curriculum.subjects.map(sub => (
              <Card 
                key={sub.id} 
                title={sub.title} 
                icon={sub.icon}
                color={sub.color}
                onClick={() => setSubject(sub.id)} 
              />
            ))}
          </div>
        );
      case 'SELECT_CHAPTER':
        const chapters = curriculum.chapters[`${currentClass}_${currentSubject}`] || [];
        if (chapters.length === 0) {
          return <div className="text-textLight text-xl font-sans font-bold">No chapters available yet for this subject.</div>;
        }
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
            {chapters.map(chap => (
              <Card 
                key={chap.id} 
                title={chap.title} 
                onClick={() => setChapter(chap.id)} 
              />
            ))}
          </div>
        );
      case 'SELECT_SECTION':
        const sections = curriculum.sections[`${currentClass}_${currentSubject}_${currentChapter}`] || [];
        if (sections.length === 0) {
          return <div className="text-textLight text-xl font-sans font-bold">No sections available yet for this chapter.</div>;
        }
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
            {sections.map(sec => (
              <Card 
                key={sec.id} 
                title={sec.title} 
                description={sec.description}
                onClick={() => setSection(sec.id, sec.gameId)} 
              />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (gameState) {
      case 'SELECT_CLASS': return 'Select Class';
      case 'SELECT_SUBJECT': return 'Select Subject';
      case 'SELECT_CHAPTER': return 'Select Chapter';
      case 'SELECT_SECTION': return 'Select Section';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-5xl px-4 py-2">
      <div className="flex w-full items-center mb-4">
        <div className="w-16 flex-shrink-0">
          {gameState !== 'SELECT_CLASS' ? (
            <button 
              onClick={goBack}
              className="w-14 h-14 bg-[#EAF6FF] rounded-full flex items-center justify-center border-2 border-[#94BBE9] shadow-sm hover:scale-110 active:scale-95 transition-all text-[#3D3752]"
            >
              <ArrowLeft className="w-8 h-8" strokeWidth={3} />
            </button>
          ) : (
            <button 
              onClick={() => useStore.getState().setGameState('MENU')}
              className="w-14 h-14 bg-[#FFF9EE] rounded-full flex items-center justify-center border-2 border-[#FFC64B] shadow-sm hover:scale-110 active:scale-95 transition-all text-[#FF9F43]"
            >
              <Home className="w-8 h-8" strokeWidth={3} />
            </button>
          )}
        </div>
        <h2 className="ms-title flex-1 text-center leading-tight">{getTitle()}</h2>
        <div className="w-16 flex-shrink-0"></div>
      </div>
      <div key={gameState} className="w-full flex justify-center ms-pop-in">
        {renderContent()}
      </div>
    </div>
  );
};

export default CurriculumMenu;
