import React, { useState, useCallback } from 'react';
import type { AnalysisResult } from './types';
import { analyzeAndGeneratePrompt, drawOnBanana } from './services/geminiService';
import Header from './components/Header';
import ArticleInput from './components/ArticleInput';
import OutputDisplay from './components/OutputDisplay';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [article, setArticle] = useState<string>('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!article.trim()) {
      setError('Please enter a Korean news article.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setImageUrl(null);

    try {
      setLoadingStep('Analyzing Korean news article...');
      const analysisResult = await analyzeAndGeneratePrompt(article);
      setResult(analysisResult);

      setLoadingStep('Conceptualizing cartoon on a nano banana...');
      const generatedImageUrl = await drawOnBanana(analysisResult.imagePrompt);
      setImageUrl(generatedImageUrl);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check the console.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  }, [article]);

  return (
    <div className="min-h-screen bg-yellow-50/50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 border border-yellow-200">
          <p className="text-center text-gray-600 mb-6">
            Paste a Korean news article below. Our AI will analyze its satirical potential, generate a creative prompt, and "draw" a political cartoon on a nano banana.
          </p>
          <ArticleInput 
            article={article} 
            setArticle={setArticle} 
            onSubmit={handleSubmit} 
            isLoading={isLoading} 
          />
          {isLoading && <Loader step={loadingStep} />}
          {error && (
            <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {!isLoading && result && imageUrl && (
            <OutputDisplay result={result} imageUrl={imageUrl} />
          )}
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Nano Banana Political Cartoons &copy; 2025. All rights reserved.</p>
          <p>An exploration of ephemeral art and AI-driven satire.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;