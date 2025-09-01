import React from 'react';
import type { CartoonTone } from '../types';

interface ToneSelectorProps {
  tones: CartoonTone[];
  selectedTone: CartoonTone;
  onToneChange: (tone: CartoonTone) => void;
  isLoading: boolean;
}

const ToneSelector: React.FC<ToneSelectorProps> = ({ tones, selectedTone, onToneChange, isLoading }) => {
  return (
    <div role="radiogroup" aria-labelledby="tone-label">
      <h3 id="tone-label" className="text-lg font-semibold text-center text-gray-700 mb-3">Choose a Tone</h3>
      <div className="flex flex-wrap justify-center gap-3">
        {tones.map((tone) => (
          <button
            key={tone.id}
            onClick={() => onToneChange(tone)}
            disabled={isLoading}
            role="radio"
            aria-checked={selectedTone.id === tone.id}
            className={`px-5 py-2 text-sm font-medium rounded-md border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed
              ${
                selectedTone.id === tone.id
                  ? 'bg-yellow-400 border-yellow-500 text-yellow-900 shadow-md'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-yellow-100 hover:border-yellow-300'
              }`}
          >
            {tone.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ToneSelector;
