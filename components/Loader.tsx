import React from 'react';
import { BananaIcon } from './icons/BananaIcon';

interface LoaderProps {
  step: string;
}

const loadingMessages = [
    "Warming up the nano-etching lasers...",
    "Consulting with tiny artists...",
    "Finding the perfect banana canvas...",
    "Distilling satire from headlines...",
    "Polishing the peel for maximum clarity...",
];

const Loader: React.FC<LoaderProps> = ({ step }) => {
  const [message, setMessage] = React.useState(loadingMessages[0]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = loadingMessages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-6 text-center p-4 bg-yellow-100/50 rounded-lg border border-yellow-200">
      <div className="flex items-center justify-center">
        <BananaIcon className="h-12 w-12 text-yellow-500 animate-bounce" />
      </div>
      <p className="mt-4 text-lg font-semibold text-yellow-800">{step}</p>
      <p className="mt-2 text-sm text-yellow-700">{message}</p>
    </div>
  );
};

export default Loader;
