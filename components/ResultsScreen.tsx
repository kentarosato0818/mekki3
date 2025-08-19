
import React from 'react';
import { Rank } from '../types';

interface ResultsScreenProps {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  rank: Rank;
  onPlayAgain: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  correctAnswers,
  totalQuestions,
  rank,
  onPlayAgain,
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-[#FFF7E6] text-center animate-fade-in">
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
      <h2 className="text-2xl md:text-4xl font-bold text-gray-700 mb-2">けっかはっぴょう！</h2>
      
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full my-4">
        <p className="text-gray-500 font-bold">あなたのスコア</p>
        <p className="font-orbitron text-7xl md:text-8xl font-bold text-[#4FC3F7] my-2">{score}</p>
        
        <div className="flex justify-around text-lg mt-4">
          <div>
            <p className="text-gray-500">せいかいすう</p>
            <p className="font-bold text-2xl md:text-3xl">{correctAnswers} / {totalQuestions}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 w-full mb-8">
        <p className="text-gray-500 font-bold">ランク</p>
        <p className="text-6xl md:text-7xl my-2">{rank.badge}</p>
        <p className="font-bold text-3xl md:text-4xl text-[#FFB74D]">{rank.name}</p>
      </div>

      <button
        onClick={onPlayAgain}
        className="w-full bg-[#FFB74D] text-white font-bold text-2xl md:text-3xl py-4 rounded-xl shadow-lg hover:bg-orange-500 transform hover:scale-105 transition-transform"
      >
        もういっかい！
      </button>
    </div>
  );
};

export default ResultsScreen;
