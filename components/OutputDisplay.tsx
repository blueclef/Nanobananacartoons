import React from 'react';
import type { AnalysisResult } from '../types';
import ResultCard from './ResultCard';

interface OutputDisplayProps {
  result: AnalysisResult;
  imageUrl: string;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ result, imageUrl }) => {
  return (
    <div className="mt-8 space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-center text-yellow-900 mb-4">The Nano Banana Cartoon</h2>
            <div className="bg-gray-100 rounded-lg p-4 shadow-inner flex justify-center items-center">
                 <img src={imageUrl} alt="Generated political cartoon on a banana" className="max-w-full h-auto rounded-lg shadow-lg" />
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
