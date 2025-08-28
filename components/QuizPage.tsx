
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Question, Language, UiTranslations, Answers } from '../types.ts';
import { QUIZ_QUESTIONS } from '../data/quizData.ts';
import Icon from './Icon.tsx';

interface QuizPageProps {
  language: Language;
  ui: UiTranslations;
  onComplete: (answers: Answers) => void;
  savedProgress: {
    answers: Answers;
    endTime: number;
    currentQuestionIndex: number;
  } | null;
  onRestart: () => void;
}

const TOTAL_TIME = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

const QuizPage: React.FC<QuizPageProps> = ({ language, ui, onComplete, savedProgress, onRestart }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(savedProgress?.currentQuestionIndex || 0);
  const [answers, setAnswers] = useState<Answers>(savedProgress?.answers || {});
  const [endTime, setEndTime] = useState(savedProgress?.endTime || Date.now() + TOTAL_TIME);
  const [timeLeft, setTimeLeft] = useState(endTime - Date.now());

  const totalQuestions = QUIZ_QUESTIONS.length;

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = endTime - Date.now();
      if (remaining <= 0) {
        clearInterval(timer);
        setTimeLeft(0);
        onComplete(answers);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, onComplete, answers]);

  const saveProgress = useCallback(() => {
    const progress = {
      answers,
      endTime,
      currentQuestionIndex,
    };
    localStorage.setItem('rwandaQuizProgress', JSON.stringify(progress));
  }, [answers, endTime, currentQuestionIndex]);

  useEffect(() => {
    saveProgress();
  }, [saveProgress]);

  const handleSelectOption = useCallback((optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: optionIndex }));
  }, [currentQuestionIndex]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex, totalQuestions]);

  const handlePrev = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  const handleSubmit = useCallback(() => {
    if (window.confirm(ui.areYouSureSubmit)) {
        onComplete(answers);
    }
  }, [answers, onComplete, ui.areYouSureSubmit]);

  const currentQuestion: Question = QUIZ_QUESTIONS[currentQuestionIndex];
  const questionTranslation = useMemo(() => currentQuestion.translations[language], [currentQuestion, language]);
  
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key >= '1' && e.key <= '4') {
            handleSelectOption(parseInt(e.key) - 1);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentQuestionIndex === totalQuestions - 1) {
                handleSubmit();
            } else {
                handleNext();
            }
        } else if (e.key === 'ArrowRight') {
            handleNext();
        } else if (e.key === 'ArrowLeft') {
            handlePrev();
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelectOption, handleNext, handlePrev, handleSubmit, currentQuestionIndex, totalQuestions]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-5xl mx-auto bg-white p-4 rounded-xl shadow-md mb-6 border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-xl font-bold text-rwanda-blue">{ui.title}</h1>
          <div className="flex items-center gap-4 text-sm font-semibold">
             <div className="flex items-center text-red-600 bg-red-100 px-3 py-1.5 rounded-full">
                <Icon name="time" className="w-5 h-5 mr-1.5" />
                <span>{ui.timeRemaining}: {formatTime(timeLeft)}</span>
            </div>
            <button onClick={onRestart} className="flex items-center text-yellow-800 hover:text-yellow-900">
                <Icon name="restart" className="w-5 h-5 mr-1.5" />
                <span>{ui.restart}</span>
            </button>
          </div>
        </div>
         <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
            <div className="bg-rwanda-green h-2.5 rounded-full" style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}></div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-5xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200">
        <div className="mb-6">
          <p className="font-bold text-lg text-rwanda-blue mb-2">
            {ui.question} {currentQuestionIndex + 1} {ui.of} {totalQuestions}
          </p>
          <p className="text-xl md:text-2xl font-medium text-gray-800">{questionTranslation.questionText}</p>
        </div>

        <div className="space-y-4">
          {questionTranslation.options.map((option, index) => {
            const isSelected = answers[currentQuestionIndex] === index;
            const keyShortcut = index + 1;
            return (
              <button
                key={index}
                onClick={() => handleSelectOption(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center group
                  ${isSelected
                    ? 'bg-rwanda-blue border-rwanda-blue text-white shadow-lg'
                    : 'bg-gray-50 border-gray-200 hover:border-rwanda-blue hover:bg-blue-50'
                  }`}
              >
                <span className={`w-8 h-8 mr-4 rounded-md flex-shrink-0 flex items-center justify-center font-bold border-2 
                    ${isSelected ? 'bg-white text-rwanda-blue border-white' : 'bg-white text-gray-600 border-gray-300 group-hover:border-rwanda-blue group-hover:text-rwanda-blue'}`}>
                  {keyShortcut}
                </span>
                <span className="flex-grow">{option}</span>
              </button>
            );
          })}
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto mt-6">
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {ui.previous}
          </button>
          
          {currentQuestionIndex === totalQuestions - 1 ? (
             <button
                onClick={handleSubmit}
                className="px-8 py-3 font-bold text-white bg-rwanda-green rounded-lg shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
            >
                {ui.submit}
            </button>
          ) : (
            <button
                onClick={handleNext}
                className="px-8 py-3 font-bold text-white bg-rwanda-blue rounded-lg shadow-lg hover:bg-blue-800 transition-transform transform hover:scale-105"
            >
                {ui.next}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default QuizPage;