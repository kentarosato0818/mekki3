
import React from 'react';

interface QuestionCardProps {
  question: string;
  category: string;
  timeLeft: number;
  timeLimit: number;
  isAnswered: boolean;
  isCorrect: boolean;
}

const TimerCircle: React.FC<{ timeLeft: number, timeLimit: number }> = ({ timeLeft, timeLimit }) => {
    const percentage = timeLeft / timeLimit;
    const strokeDashoffset = 283 * (1 - percentage);
    const isAlert = timeLeft <= 5;
    
    let colorClass = 'stroke-sky-400';
    if (percentage <= 0.5) colorClass = 'stroke-yellow-400';
    if (percentage <= 0.25) colorClass = 'stroke-red-500';

    return (
        <div className="relative w-20 h-20 md:w-24 md:h-24">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-gray-200" strokeWidth="8" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                <circle
                    className={`transform -rotate-90 origin-center transition-all duration-1000 linear ${colorClass}`}
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={strokeDashoffset}
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center font-orbitron font-bold text-2xl md:text-3xl ${isAlert ? 'text-red-500 animate-ping-once' : 'text-gray-700'}`}>
                {timeLeft}
                 <style>{`
                    @keyframes ping-once {
                        75%, 100% {
                            transform: scale(1.2);
                            opacity: 0;
                        }
                    }
                    .animate-ping-once {
                        animation: ping-once 1s cubic-bezier(0, 0, 0.2, 1);
                    }
                `}</style>
            </span>
        </div>
    );
};


const QuestionCard: React.FC<QuestionCardProps> = ({ question, category, timeLeft, timeLimit, isAnswered, isCorrect }) => {
    
    let borderColor = 'border-gray-200';
    if (isAnswered) {
        borderColor = isCorrect ? 'border-green-400 animate-flash-green' : 'border-red-400 animate-flash-red';
    }

  return (
    <div className={`bg-white rounded-xl shadow-lg p-4 relative border-4 ${borderColor} transition-all`}>
         <style>{`
            @keyframes flash-green { 50% { border-color: #4ade80; } }
            .animate-flash-green { animation: flash-green 0.2s ease-in-out; }
            @keyframes flash-red { 50% { border-color: #f87171; } }
            .animate-flash-red { animation: flash-red 0.2s ease-in-out; }
         `}</style>
      <div className="absolute -top-4 left-4 bg-[#FFB74D] text-white px-3 py-1 rounded-full text-sm font-bold">
        {category}
      </div>
      <div className="absolute top-2 right-2">
        <TimerCircle timeLeft={timeLeft} timeLimit={timeLimit} />
      </div>
      <div className="pt-8 pr-20 md:pr-28 min-h-[120px] md:min-h-[160px] flex items-center">
        <p className="text-xl md:text-2xl font-bold leading-relaxed text-gray-800">{question}</p>
      </div>
    </div>
  );
};

export default QuestionCard;
