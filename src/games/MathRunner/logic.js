import { mathQuestions } from './questions';

export const getRandomQuestion = () => {
  const randomIndex = Math.floor(Math.random() * mathQuestions.length);
  return mathQuestions[randomIndex];
};

export const checkAnswer = (question, selectedAnswer) => {
  return question.answer === selectedAnswer;
};
