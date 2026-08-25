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

const classGradients = [
  'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)',
  'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
  'linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)',
  'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
  'linear-gradient(135deg, #B12A5B 0%, #FF8A78 100%)',
  'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
  'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
  'linear-gradient(135deg, #F6D365 0%, #FDA085 100%)'
];

const ClassCard = ({ id, title, onClick }) => {
  const num = parseInt(id.replace('class', ''), 10);
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const romanTitle = `Class ${roman[num - 1] || num}`;
  const bgGradient = classGradients[(num - 1) % classGradients.length];
  
  return (
    <button 
      onClick={onClick}
      className="relative hover:scale-105 active:scale-95 transition-all duration-300 flex flex-col items-center justify-center group w-full"
    >
      <div 
        className="p-6 rounded-[36px] overflow-hidden hover:ring-4 hover:ring-white/50 hover:shadow-xl transition-all border-4 border-white w-full aspect-square flex items-center justify-center shadow-lg"
        style={{ 
          background: bgGradient,
          boxShadow: '0 14px 0 rgba(61,55,82,0.08), 0 22px 40px rgba(61,55,82,0.14)'
        }}
      >
        <span className="font-display text-5xl text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-300 text-center tracking-wide">
          {romanTitle}
        </span>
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
