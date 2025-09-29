
import React from 'react';
import ClockIcon from './icons/ClockIcon';

interface ResultDisplayProps {
  totalHours: number | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ totalHours }) => {
  const hasResult = totalHours !== null;

  return (
    <div className={`bg-gray-900/50 border border-white/20 rounded-lg p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ${hasResult ? 'min-h-[140px]' : 'min-h-[80px]'}`}>
      <div className="flex items-center gap-3">
         <ClockIcon className="w-6 h-6 text-purple-300" />
         <h2 className="text-lg font-semibold text-purple-200 tracking-wide">
           Total Hours Worked
         </h2>
      </div>
      {hasResult ? (
        <p className="text-5xl font-bold text-white mt-2">
          {totalHours.toFixed(2)}
        </p>
      ) : (
        <p className="text-gray-400 mt-2 text-sm">
          Enter times and click calculate.
        </p>
      )}
    </div>
  );
};

export default ResultDisplay;
