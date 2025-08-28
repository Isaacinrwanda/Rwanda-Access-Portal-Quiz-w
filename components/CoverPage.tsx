
import React from 'react';
import { UiTranslations } from '../types.ts';

interface CoverPageProps {
  ui: UiTranslations;
  userName: string;
  setUserName: (name: string) => void;
  onStart: () => void;
}

const CoverPage: React.FC<CoverPageProps> = ({ ui, userName, setUserName, onStart }) => {
  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      onStart();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 text-center">
      <div className="w-full max-w-2xl bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200">
        <div className="flex justify-center items-center mb-6">
          <div className="bg-rwanda-blue p-3 rounded-full">
            <div className="bg-rwanda-yellow p-2 rounded-full">
              <div className="bg-rwanda-green p-4 rounded-full text-white font-black text-4xl">🇷🇼</div>
            </div>
          </div>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-rwanda-blue mb-4">{ui.title}</h1>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">{ui.welcomeMessage}</p>
        <form onSubmit={handleStart} className="w-full max-w-md mx-auto">
          <div className="mb-6">
            <label htmlFor="userName" className="sr-only">{ui.yourName}</label>
            <input
              id="userName"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder={ui.yourName}
              required
              className="w-full px-4 py-3 text-lg border-gray-300 rounded-lg shadow-sm focus:ring-rwanda-blue focus:border-rwanda-blue transition duration-150 ease-in-out"
            />
          </div>
          <button
            type="submit"
            disabled={!userName.trim()}
            className="w-full px-8 py-4 text-xl font-bold text-white bg-rwanda-green rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
          >
            {ui.startQuiz}
          </button>
        </form>
      </div>
       <footer className="mt-8 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Kellen. All Rights Reserved.
      </footer>
    </div>
  );
};

export default CoverPage;