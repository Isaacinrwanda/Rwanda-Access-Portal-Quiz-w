
import React from 'react';
import { Language, LanguageLabels, UiTranslations } from '../types.ts';
import Icon from './Icon.tsx';

interface InstructionsPageProps {
  ui: UiTranslations;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  onBegin: () => void;
}

const InstructionsPage: React.FC<InstructionsPageProps> = ({ ui, currentLanguage, onLanguageChange, onBegin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-3xl bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-rwanda-blue mb-6 text-center">{ui.instructionsTitle}</h1>
        
        <ul className="space-y-4 mb-8 list-disc list-inside text-gray-700">
          {ui.instructions.map((instruction, index) => (
            <li key={index} className="flex items-start">
              <span className="text-rwanda-green mr-3 mt-1">✓</span>
              <span>{instruction}</span>
            </li>
          ))}
        </ul>

        <div className="mb-8 p-4 bg-rwanda-yellow bg-opacity-20 border-l-4 border-rwanda-yellow rounded-r-lg">
             <p className="text-yellow-800 font-semibold">{ui.passThreshold}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <label htmlFor="language-select" className="font-semibold text-gray-700 flex items-center">
                <Icon name="language" className="w-5 h-5 mr-2" />
                {ui.selectLanguage}
            </label>
            <select
                id="language-select"
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="w-full sm:w-auto px-4 py-2 border-gray-300 rounded-lg shadow-sm focus:ring-rwanda-blue focus:border-rwanda-blue transition"
            >
                {Object.entries(LanguageLabels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                ))}
            </select>
        </div>

        <div className="text-center">
            <button
                onClick={onBegin}
                className="w-full md:w-auto px-10 py-4 text-xl font-bold text-white bg-rwanda-blue rounded-lg shadow-lg hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105"
            >
                {ui.beginQuiz}
            </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;