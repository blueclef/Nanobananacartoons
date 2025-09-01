import React from 'react';

interface ArticleInputProps {
  article: string;
  setArticle: (article: string) => void;
  isLoading: boolean;
}

const ArticleInput: React.FC<ArticleInputProps> = ({ article, setArticle, isLoading }) => {
  return (
    <textarea
      value={article}
      onChange={(e) => setArticle(e.target.value)}
      placeholder="여기에 한국어 뉴스 기사나 URL을 붙여넣으세요..."
      className="w-full h-48 p-4 bg-white text-gray-800 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition duration-200 resize-none disabled:bg-gray-100 disabled:text-gray-500"
      disabled={isLoading}
      aria-label="Korean news article or URL input"
    />
  );
};

export default ArticleInput;