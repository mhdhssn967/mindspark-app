import { questions } from './questions';

export const getRandomQuestion = () => {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
};

export const checkAnswer = (question, selectedAnswer) => {
  return question.answer === selectedAnswer;
};
