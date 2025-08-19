
import React from 'react';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Question } from '../types';
import Hud from './Hud';
import QuestionCard from './QuestionCard';
import AnswerOptions from './AnswerOptions';

interface QuizScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  combo: number;
  onAnswer: (isCorrect: boolean, timeLeft: number) => void;
  onNext: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  score,
  combo,
  onAnswer,
  onNext,
}) => {
  const [timeLeft, setTimeLeft] = useState(question.time_limit_sec);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setTimeLeft(question.time_limit_sec);
    setSelectedAnswer(null);
    setIsAnswered(false);
  }, [question]);

  const handleTimeUp = useCallback(() => {
    if (!isAnswered) {
      setIsAnswered(true);
      onAnswer(false, 0);
      setTimeout(onNext, 2000);
    }
  }, [isAnswered, onAnswer, onNext]);


  useEffect(() => {
    if (isAnswered) return;

    if (timeLeft <= 0) {
      handleTimeUp();
      return;
    }
    
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, isAnswered, handleTimeUp]);
  
  const handleSelectAnswer = (index: number) => {
    if (isAnswered) return;

    const isCorrect = index === question.answer_index;
    setIsAnswered(true);
    setSelectedAnswer(index);
    onAnswer(isCorrect, timeLeft);

    setTimeout(() => {
      onNext();
    }, 2000); // Wait 2 seconds before next question
  };

  const particleColors = useMemo(() => ["#FFB74D", "#4FC3F7", "#A5D6A7", "#FF7A7A"], []);

  const CorrectParticles = () => {
    if (selectedAnswer === null || selectedAnswer !== question.answer_index) return null;

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        {Array.from({ length: 20 }).map((_, i) => {
          const style = {
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: particleColors[Math.floor(Math.random() * particleColors.length)],
            animation: `fade-out-and-explode 0.6s ${i * 0.02}s forwards`,
          };
          return <div key={i} className="absolute w-2 h-2 rounded-full" style={style} />;
        })}
        <style>{`
          @keyframes fade-out-and-explode {
            from { opacity: 1; transform: scale(1); }
            to { opacity: 0; transform: scale(3) translate(${(Math.random() - 0.5) * 100}px, ${(Math.random() - 0.5) * 100}px); }
          }
        `}</style>
      </div>
    );
  };


  return (
    <div className="flex flex-col h-full bg-[#FFF7E6] p-4 pt-0">
      <Hud 
        current={questionNumber}
        total={totalQuestions}
        score={score}
        combo={combo}
      />
      <div className="flex-grow flex flex-col justify-between pt-4">
        <QuestionCard
          question={question.question}
          category={question.category}
          timeLeft={timeLeft}
          timeLimit={question.time_limit_sec}
          isAnswered={isAnswered}
          isCorrect={selectedAnswer === question.answer_index}
        />
        <AnswerOptions
          options={question.options}
          correctAnswerIndex={question.answer_index}
          selectedAnswerIndex={selectedAnswer}
          isAnswered={isAnswered}
          onSelect={handleSelectAnswer}
        />
      </div>
      {isAnswered && (
        <div className="absolute bottom-0 left-0 right-0 bg-white p-4 border-t-2 border-gray-200 shadow-up">
            <h3 className="font-bold text-lg text-[#4FC3F7]">かいせつ</h3>
            <p className="text-gray-700">{question.explanation}</p>
        </div>
      )}
      <CorrectParticles />
    </div>
  );
};

export default QuizScreen;
