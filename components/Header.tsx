
import React from 'react';
import { DumbbellIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4 py-5 flex items-center">
        <DumbbellIcon className="h-8 w-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Gym Pro <span className="text-cyan-400">Guia de Exercícios</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
