import React from 'react';
import type { AnalysisResult } from '../types';
import ResultCard from './ResultCard';
import ImageEditor from './ImageEditor';

interface OutputDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
  onReset: () => void;
  onEdit: (prompt: string, compositeFile?: File) => void;
  isEditing: boolean;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ result, imageUrl, onReset, onEdit, isEditing }) => {
  const filename = `${result.suggestedFilename || 'political-cartoon'}.png`;

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-8 space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-center text-yellow-900 mb-4">Generated Political Cartoon</h2>
            <div className="bg-gray-100 rounded-lg p-4 shadow-inner flex flex-col justify-center items-center gap-4">
                 <img src={imageUrl} alt="Generated political cartoon" className="max-w-full h-auto rounded-lg shadow-lg" />
                 <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-3 mt-2">
                    <button
                        onClick={handleDownload}
                        className="w-full max-w-xs flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md text-yellow-900 bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-105"
                    >
                        Download Cartoon
                    </button>
                    <button
                        onClick={onReset}
                        className="w-full max-w-xs flex items-center justify-center px-6 py-2 border border-yellow-400 text-base font-medium rounded-md text-yellow-800 bg-white hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-105"
                    >
                        Generate New Cartoon
                    </button>
                 </div>
                 <ImageEditor onEditSubmit={onEdit} isEditing={isEditing} />
            </div>
        </div>

        <ResultCard title="Generated Image Prompt">
            <p className="text-gray-700 italic">"{result.imagePrompt}"</p>
        </ResultCard>

        <ResultCard title="Satirical Angle">
            <p className="text-gray-700">{result.satiricalAngle}</p>
        </ResultCard>

        <ResultCard title="Article Summary (English)">
            <p className="text-gray-700">{result.summary}</p>
        </ResultCard>

        <ResultCard title="Sentiment Analysis">
            <p className="text-gray-700 font-semibold">{result.sentiment}</p>
        </ResultCard>
      </div>
    </div>
  );
};

export default OutputDisplay;