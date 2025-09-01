import React, { useState, useCallback } from 'react';
import type { AnalysisResult, CartoonStyle, CartoonTone } from './types';
import { analyzeAndGeneratePrompt, generateCartoonImage, editCartoonImage } from './services/geminiService';
import Header from './components/Header';
import ArticleInput from './components/ArticleInput';
import OutputDisplay from './components/OutputDisplay';
import Loader from './components/Loader';
import { CARTOON_STYLES, CARTOON_TONES } from './constants';
import StyleSelector from './components/StyleSelector';
import ToneSelector from './components/ToneSelector';
import { fileToDataUrl } from './utils/fileUtils';

const App: React.FC = () => {
  const [article, setArticle] = useState<string>('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<CartoonStyle>(CARTOON_STYLES[0]);
  const [selectedTone, setSelectedTone] = useState<CartoonTone>(CARTOON_TONES[1]);

  const handleSubmit = useCallback(async () => {
    if (!article.trim()) {
      setError('Please enter a Korean news article or a URL.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setImageUrl(null);

    try {
      setLoadingStep('Analyzing article or URL...');
      const analysisResult = await analyzeAndGeneratePrompt(article);
      setResult(analysisResult);

      setLoadingStep('Generating political cartoon...');
      const generatedImageUrl = await generateCartoonImage(
        analysisResult.imagePrompt, 
        selectedStyle.prompt,
        selectedTone.prompt
      );
      setImageUrl(generatedImageUrl);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check the console.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  }, [article, selectedStyle, selectedTone]);
  
  const handleEdit = useCallback(async (prompt: string, compositeFile?: File) => {
    if (!imageUrl) return;
    if (!prompt.trim()) {
        setError("Please enter an editing instruction.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setLoadingStep('Applying nano-edits to cartoon...');

    try {
        let compositeImageDataUrl: string | undefined = undefined;
        if (compositeFile) {
            compositeImageDataUrl = await fileToDataUrl(compositeFile);
        }

        const editedImageUrl = await editCartoonImage(imageUrl, prompt, compositeImageDataUrl);
        setImageUrl(editedImageUrl);
    } catch (err) {
        console.error("Editing Error:", err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred during editing.');
    } finally {
        setIsLoading(false);
        setLoadingStep('');
    }
  }, [imageUrl]);

  const handleReset = useCallback(() => {
    setArticle('');
    setResult(null);
    setImageUrl(null);
    setError(null);
    setIsLoading(false);
    setLoadingStep('');
    setSelectedStyle(CARTOON_STYLES[0]);
    setSelectedTone(CARTOON_TONES[1]);
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50/50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 border border-yellow-200">
          <p className="text-center text-gray-600 mb-6">
            Paste a Korean news article or a URL (e.g., news link, YouTube video) below. Our AI will analyze it, generate a creative prompt, and draw a political cartoon.
          </p>
          <div className="space-y-6">
            <ArticleInput 
              article={article} 
              setArticle={setArticle} 
              isLoading={isLoading} 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              <StyleSelector
                  styles={CARTOON_STYLES}
                  selectedStyle={selectedStyle}
                  onStyleChange={setSelectedStyle}
                  isLoading={isLoading}
              />
              <ToneSelector
                  tones={CARTOON_TONES}
                  selectedTone={selectedTone}
                  onToneChange={setSelectedTone}
                  isLoading={isLoading}
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={isLoading || !article.trim()}
              className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-yellow-900 bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
            >
              {isLoading && loadingStep.startsWith('Generating') ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                'Generate Cartoon'
              )}
            </button>
          </div>
          {isLoading && <Loader step={loadingStep} />}
          {error && (
            <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {!isLoading && result && imageUrl && (
            <OutputDisplay 
              result={result} 
              imageUrl={imageUrl} 
              onReset={handleReset}
              onEdit={handleEdit}
              isEditing={isLoading}
            />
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