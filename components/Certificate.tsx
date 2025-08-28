
import React, { forwardRef } from 'react';
import { UiTranslations } from '../types.ts';
import Icon from './Icon.tsx';

interface CertificateProps {
  ui: UiTranslations;
  userName: string;
  score: number;
}

const Certificate = forwardRef<HTMLDivElement, CertificateProps>(({ ui, userName, score }, ref) => {
  const date = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div ref={ref} className="bg-white p-8 relative border-4 border-rwanda-blue" style={{ aspectRatio: '1.414 / 1' }}>
      <div className="absolute inset-0 bg-no-repeat bg-center bg-contain opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3e%3ctext y='.9em' font-size='90'%3e🇷🇼%3c/text%3e%3c/svg%3e")` }}></div>
      <div className="relative z-10 flex flex-col items-center justify-between h-full text-center text-gray-800">
        <header className="w-full">
            <div className="flex justify-center items-center mb-4">
                <Icon name="certificate" className="w-16 h-16 text-rwanda-yellow"/>
            </div>
            <h1 className="certificate text-3xl font-bold text-rwanda-blue tracking-wider">{ui.certificateTitle}</h1>
            <h2 className="certificate text-5xl font-bold mt-2">{ui.certificateOfCompletion}</h2>
        </header>

        <main className="my-auto">
            <p className="text-lg mt-4">{ui.proudlyPresentedTo}</p>
            <p className="certificate text-4xl md:text-5xl font-bold my-4 border-b-2 border-rwanda-yellow pb-2 px-8">
            {userName}
            </p>
            <p className="text-base max-w-lg mx-auto">{ui.forSuccessfullyCompleting}</p>
        </main>
        
        <footer className="w-full flex justify-between items-end">
          <div className="text-left">
            <p className="font-bold">{ui.date}</p>
            <p className="text-sm">{date}</p>
            <p className="font-bold mt-2">{ui.score}</p>
            <p className="text-sm">{score.toFixed(0)}%</p>
          </div>
          <div className="text-center">
            <svg viewBox="0 0 200 50" className="h-12 w-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
              <path fill="none" stroke="#1a202c" strokeWidth="1.5" d="M2,25 C10,5 40,5 50,25 C60,45 80,45 90,25 C100,5 120,5 130,25 C140,45 160,45 170,25 C180,5 190,5 198,25" />
            </svg>
            <div className="border-t-2 border-gray-600 pt-1">
              <p className="font-bold text-sm">{ui.officialName}</p>
              <p className="text-xs italic">{ui.officialTitle}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
});

Certificate.displayName = 'Certificate';

export default Certificate;