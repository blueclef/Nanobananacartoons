import React from 'react';
import type { CartoonStyle } from '../types';

interface StyleSelectorProps {
  styles: CartoonStyle[];
  selectedStyle: CartoonStyle;
  onStyleChange: (style: CartoonStyle) => void;
  isLoading: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyle, onStyleChange, isLoading }) => {
  return (
    <div role="radiogroup" aria-labelledby="style-label">
      <h3 id="style-label" className="text-lg font-semibold text-center text-gray-700 mb-3">Choose a Cartoon Style</h3>
      <div className="flex flex-wrap justify-center gap-3">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style)}
            disabled={isLoading}
            role="radio"
            aria-checked={selectedStyle.id === style.id}
            className={`px-5 py-2 text-sm font-medium rounded-md border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed
              ${
                selectedStyle.id === style.id
                  ? 'bg-yellow-400 border-yellow-500 text-yellow-900 shadow-md'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-yellow-100 hover:border-yellow-300'
              }`}
          >
            {style.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;
