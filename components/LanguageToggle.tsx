import React from 'react';
import { Language } from '../types';

interface Props {
  currentLang: Language;
  onToggle: (lang: Language) => void;
}

const LanguageToggle: React.FC<Props> = ({ currentLang, onToggle }) => {
  return (
    <div className="flex bg-gray-200 rounded-full p-1 border border-gray-300">
      <button
        onClick={() => onToggle('ru')}
        className={`px-3 py-1 text-sm font-bold rounded-full transition-all duration-300 ${
          currentLang === 'ru'
            ? 'bg-blue-600 text-white shadow-md'
            : 'text-gray-600 hover:text-blue-600'
        }`}
      >
        RU
      </button>
      <button
        onClick={() => onToggle('es')}
        className={`px-3 py-1 text-sm font-bold rounded-full transition-all duration-300 ${
          currentLang === 'es'
            ? 'bg-red-600 text-white shadow-md'
            : 'text-gray-600 hover:text-red-600'
        }`}
      >
        ES
      </button>
    </div>
  );
};

export default LanguageToggle;