import React from 'react';
import { BananaIcon } from './icons/BananaIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-yellow-400 p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-center space-x-4">
        <BananaIcon className="h-10 w-10 text-yellow-900" />
        <h1 className="text-2xl md:text-4xl font-bold text-yellow-900 tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Nano Banana Political Cartoons
        </h1>
      </div>
    </header>
  );
};

export default Header;
