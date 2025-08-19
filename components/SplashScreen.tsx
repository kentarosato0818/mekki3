
import React from 'react';
import { useState } from 'react';
import { QuizMode } from '../types';

interface SplashScreenProps {
  onStartGame: (mode: QuizMode, numQuestions: number) => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onStartGame }) => {
  const [mode, setMode] = useState<QuizMode>('MIXED');
  const [numQuestions, setNumQuestions] = useState(10);

  const modes: { id: QuizMode, name: string }[] = [
    { id: 'MIXED', name: 'おまかせ'},
    { id: 'EASY', name: 'やさしい' },
    { id: 'MEDIUM', name: 'ふつう' },
    { id: 'HARD', name: '鬼ムズ' },
  ];
  
  const questionCounts = [5, 10, 20];

  return (
    <div className="flex flex-col h-full p-4 md:p-8 bg-[#FFF7E6] text-center">
      <div className="flex-grow flex flex-col items-center justify-center pt-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#4FC3F7] font-orbitron">めっき博士になろう</h1>
        <p className="text-lg md:text-xl mt-2 text-gray-600">Plating Doctor</p>
        <div className="w-36 h-36 my-6 md:my-8 md:w-48 md:h-48">
            <svg viewBox="0 0 100 100" stroke="#4FC3F7">
                <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" transform="rotate(25 50 50)">
                    <circle cx="50" cy="50" r="42" strokeDasharray="230 34" />
                </g>
                <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M35 30V70" />
                    <path d="M60 30L35 50L60 70" />
                </g>
            </svg>
        </div>
      </div>

      <div className="w-full max-w-sm md:max-w-3xl mx-auto pb-4">
        <div className="md:flex md:items-end md:justify-between md:gap-8">
          {/* Left Panel: Settings */}
          <div className="md:flex-1">
            <div className="mb-6">
              <p className="font-bold text-gray-700 mb-2 text-center">モードせんたく</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {modes.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`p-3 rounded-lg font-bold transition-all text-sm ${
                      mode === m.id ? 'bg-[#4FC3F7] text-white shadow-md' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-bold text-gray-700 mb-2 text-center">もんだいすう</p>
              <div className="flex justify-center bg-gray-200 rounded-lg p-1">
                {questionCounts.map(count => (
                  <button
                    key={count}
                    onClick={() => setNumQuestions(count)}
                    className={`w-1/3 p-2 rounded-md font-bold transition-colors ${
                      numQuestions === count ? 'bg-white text-[#4FC3F7] shadow' : 'text-gray-600'
                    }`}
                  >
                    {count}問
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Panel: Start Button */}
          <div className="mt-8 md:mt-0 md:w-1/3">
            <button
              onClick={() => onStartGame(mode, numQuestions)}
              className="w-full bg-[#FFB74D] text-white font-bold text-2xl py-4 md:py-6 md:text-3xl rounded-xl shadow-lg hover:bg-orange-500 transform hover:scale-105 transition-transform"
            >
              スタート！
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;