
import React from 'react';
import { useState, useCallback } from 'react';
import { GameStatus, Question, Difficulty, QuizMode } from './types';
import { QUESTIONS, DIFFICULTY_POINTS, TIME_BONUS_MULTIPLIER, COMBO_BONUS, RANKS } from './constants';
import SplashScreen from './components/SplashScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';

const App: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<GameStatus>('start');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);

  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const startGame = useCallback((mode: QuizMode, numQuestions: number) => {
    let selectedQuestions: Question[];
    if (mode === 'MIXED') {
      const easyCount = Math.ceil(numQuestions * 0.5);
      const mediumCount = Math.floor(numQuestions * 0.3);
      const hardCount = numQuestions - easyCount - mediumCount;

      const easyQs = shuffleArray(QUESTIONS.filter(q => q.difficulty === Difficulty.EASY)).slice(0, easyCount);
      const mediumQs = shuffleArray(QUESTIONS.filter(q => q.difficulty === Difficulty.MEDIUM)).slice(0, mediumCount);
      const hardQs = shuffleArray(QUESTIONS.filter(q => q.difficulty === Difficulty.HARD)).slice(0, hardCount);
      
      selectedQuestions = shuffleArray([...easyQs, ...mediumQs, ...hardQs]);
    } else {
      selectedQuestions = shuffleArray(QUESTIONS.filter(q => q.difficulty === mode)).slice(0, numQuestions);
    }
    
    const processedQuestions = selectedQuestions.map(q => {
        const correctAnswer = q.options[q.answer_index];
        const shuffledOptions = shuffleArray([...q.options]);
        const newAnswerIndex = shuffledOptions.indexOf(correctAnswer);
        return {
            ...q,
            options: shuffledOptions,
            answer_index: newAnswerIndex
        };
    });

    setQuizQuestions(processedQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCombo(0);
    setCorrectAnswersCount(0);
    setGameStatus('quiz');
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean, timeLeft: number) => {
    if (isCorrect) {
      const currentQuestion = quizQuestions[currentQuestionIndex];
      const difficulty = currentQuestion.difficulty;
      
      const basePoints = DIFFICULTY_POINTS[difficulty];
      const timeBonus = timeLeft * TIME_BONUS_MULTIPLIER[difficulty];
      
      const newCombo = combo + 1;
      const comboBonus = COMBO_BONUS[newCombo] || (newCombo > 4 ? COMBO_BONUS[4] : 0);
      
      setScore(prev => prev + basePoints + timeBonus + comboBonus);
      setCombo(newCombo);
      setCorrectAnswersCount(prev => prev + 1);
    } else {
      setCombo(0);
    }
  }, [quizQuestions, currentQuestionIndex, combo]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameStatus('results');
    }
  }, [currentQuestionIndex, quizQuestions.length]);
  
  const handlePlayAgain = useCallback(() => {
    setGameStatus('start');
  }, []);

  const getRank = (finalScore: number) => {
    return RANKS.find(r => finalScore >= r.threshold) || RANKS[RANKS.length - 1];
  };

  return (
    <div className="bg-[#FFF7E6] min-h-screen text-gray-800 flex items-center justify-center p-0 md:p-4">
      <div className="w-full max-w-md md:max-w-2xl lg:max-w-4xl h-full md:min-h-[680px] md:h-auto md:max-h-[95vh] bg-white rounded-none md:rounded-2xl shadow-2xl overflow-y-auto flex flex-col relative">
        {gameStatus === 'start' && <SplashScreen onStartGame={startGame} />}
        {gameStatus === 'quiz' && quizQuestions.length > 0 && (
          <QuizScreen
            question={quizQuestions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={quizQuestions.length}
            score={score}
            combo={combo}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
          />
        )}
        {gameStatus === 'results' && (
          <ResultsScreen 
            score={score}
            correctAnswers={correctAnswersCount}
            totalQuestions={quizQuestions.length}
            rank={getRank(score)}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </div>
    </div>
  );
};

export default App;