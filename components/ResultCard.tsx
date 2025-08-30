import React from 'react';

interface ResultCardProps {
  title: string;
  children: React.ReactNode;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, children }) => {
  return (
    <div className="bg-yellow-50/70 p-4 rounded-lg shadow-md border border-yellow-200 h-full">
      <h3 className="text-lg font-semibold text-yellow-800 border-b-2 border-yellow-200 pb-2 mb-3">
        {title}
      </h3>
      <div className="prose prose-sm max-w-none">
        {children}
      </div>
    </div>
  );
};

export default ResultCard;
