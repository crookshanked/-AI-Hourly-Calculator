
import React from 'react';
import CalculatorCard from './components/CalculatorCard';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4 font-sans">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Hourly Time Calculator
        </h1>
        <p className="text-lg text-purple-200 mt-2">
          Easily calculate your work hours for invoices.
        </p>
      </div>
      <CalculatorCard />
      <footer className="absolute bottom-4 text-center text-gray-500 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS</p>
      </footer>
    </main>
  );
};

export default App;
