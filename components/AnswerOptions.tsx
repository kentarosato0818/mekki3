
import React from 'react';
import { CircleIcon, TriangleIcon, SquareIcon, StarIcon } from './Icons';

interface AnswerOptionsProps {
  options: string[];
  correctAnswerIndex: number;
  selectedAnswerIndex: number | null;
  isAnswered: boolean;
  onSelect: (index: number) => void;
}

const AnswerOptions: React.FC<AnswerOptionsProps> = ({
  options,
  correctAnswerIndex,
  selectedAnswerIndex,
  isAnswered,
  onSelect,
}) => {
  const icons = [
    <CircleIcon className="w-6 h-6 mr-3" />,
    <TriangleIcon className="w-6 h-6 mr-3" />,
    <SquareIcon className="w-6 h-6 mr-3" />,
    <StarIcon className="w-6 h-6 mr-3" />,
  ];

  const getButtonClass = (index: number) => {
    let baseClass = 'w-full flex items-center text-left p-4 rounded-lg font-bold text-lg transition-all duration-300 mb-3 md:mb-0 shadow-md border-b-4';

    if (!isAnswered) {
      return `${baseClass} bg-white border-gray-200 text-gray-700 hover:bg-sky-100 hover:border-sky-300 transform hover:-translate-y-1`;
    }

    if (index === correctAnswerIndex) {
      return `${baseClass} bg-green-400 border-green-600 text-white animate-pulse-correct`;
    }
    
    if (index === selectedAnswerIndex) {
      return `${baseClass} bg-red-400 border-red-600 text-white`;
    }

    return `${baseClass} bg-gray-200 border-gray-300 text-gray-500 opacity-70`;
  };
  
  return (
    <div className="md:grid md:grid-cols-2 md:gap-4">
        <style>{`
            @keyframes pulse-correct {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.03); }
            }
            .animate-pulse-correct { animation: pulse-correct 1s infinite; }
        `}</style>
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          disabled={isAnswered}
          className={getButtonClass(index)}
        >
          {icons[index]}
          <span>{option}</span>
        </button>
      ))}
    </div>
  );
};

export default AnswerOptions;
