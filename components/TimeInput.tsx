
import React from 'react';

interface TimeInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const TimeInput: React.FC<TimeInputProps> = ({ id, label, value, onChange }) => {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-2 text-sm font-medium text-purple-200">
        {label}
      </label>
      <input
        id={id}
        type="time"
        value={value}
        onChange={onChange}
        className="bg-gray-900/50 border border-white/20 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition duration-200"
        required
      />
    </div>
  );
};

export default TimeInput;
