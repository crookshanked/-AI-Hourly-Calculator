
import React, { useState, useCallback } from 'react';
import TimeInput from './TimeInput';
import ResultDisplay from './ResultDisplay';

const CalculatorCard: React.FC = () => {
  const [startTime, setStartTime] = useState<string>('08:00');
  const [lunchStart, setLunchStart] = useState<string>('12:30');
  const [lunchEnd, setLunchEnd] = useState<string>('13:30');
  const [endTime, setEndTime] = useState<string>('18:00');
  const [totalHours, setTotalHours] = useState<number | null>(null);
  const [error, setError] = useState<string>('');

  const timeToMinutes = (time: string): number => {
    if (!time) return 0;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const handleCalculate = useCallback((event?: React.FormEvent) => {
    if (event) event.preventDefault();
    
    setError('');
    setTotalHours(null);

    if (!startTime || !lunchStart || !lunchEnd || !endTime) {
      setError('Please fill in all time fields.');
      return;
    }

    const startMinutes = timeToMinutes(startTime);
    const lunchStartMinutes = timeToMinutes(lunchStart);
    const lunchEndMinutes = timeToMinutes(lunchEnd);
    const endMinutes = timeToMinutes(endTime);

    if (startMinutes >= endMinutes) {
      setError('Job end time must be after job start time.');
      return;
    }
    if (lunchStartMinutes >= lunchEndMinutes) {
      setError('Lunch end time must be after lunch start time.');
      return;
    }
    if (startMinutes > lunchStartMinutes || lunchEndMinutes > endMinutes) {
      setError('Lunch break must be within job hours.');
      return;
    }

    const totalWorkMinutes = endMinutes - startMinutes;
    const lunchMinutes = lunchEndMinutes - lunchStartMinutes;
    const netWorkMinutes = totalWorkMinutes - lunchMinutes;
    const hours = netWorkMinutes / 60;

    setTotalHours(hours);
  }, [startTime, lunchStart, lunchEnd, endTime]);

  return (
    <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 border border-white/20">
      <form onSubmit={handleCalculate} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <TimeInput
            id="start-time"
            label="Job Start Time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          <TimeInput
            id="end-time"
            label="Job End Time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
          <TimeInput
            id="lunch-start"
            label="Lunch Start Time"
            value={lunchStart}
            onChange={(e) => setLunchStart(e.target.value)}
          />
          <TimeInput
            id="lunch-end"
            label="Lunch End Time"
            value={lunchEnd}
            onChange={(e) => setLunchEnd(e.target.value)}
          />
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-200 p-3 rounded-lg text-center text-sm">
            {error}
          </div>
        )}

        <ResultDisplay totalHours={totalHours} />

        <button
          type="submit"
          className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          Calculate Hours
        </button>
      </form>
    </div>
  );
};

export default CalculatorCard;
