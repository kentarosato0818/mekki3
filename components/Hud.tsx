
import React from 'react';

interface HudProps {
  current: number;
  total: number;
  score: number;
  combo: number;
}

const Hud: React.FC<HudProps> = ({ current, total, score, combo }) => {
  const progress = (current / total) * 100;

  return (
    <header className="py-3 px-2 sticky top-0 bg-[#FFF7E6] z-10">
      <div className="flex items-center justify-between">
        <div className="flex-1">
            <div className="flex items-center h-10">
                 {combo > 1 && (
                     <div className="ml-2 bg-[#FFB74D] text-white font-bold rounded-full px-3 py-1 text-sm animate-bounce">
                         x{combo}
                     </div>
                 )}
            </div>
        </div>
        <div className="flex-[3] text-center">
          <div className="w-full bg-gray-200 rounded-full h-3.5 relative">
            <div
              className="bg-[#4FC3F7] h-3.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
            <span className="absolute inset-0 text-xs font-bold text-white flex items-center justify-center">
              {current}/{total}
            </span>
          </div>
        </div>
        <div className="flex-1 text-right">
          <span className="font-orbitron font-bold text-2xl md:text-3xl text-gray-700">{score}</span>
        </div>
      </div>
    </header>
  );
};

export default Hud;
