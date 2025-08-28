
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Language, UiTranslations, Answers } from './types.ts';
import { UI_TRANSLATIONS } from './data/quizData.ts';
import CoverPage from './components/CoverPage.tsx';
import InstructionsPage from './components/InstructionsPage.tsx';
import QuizPage from './components/QuizPage.tsx';
import ResultsPage from './components/ResultsPage.tsx';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.COVER);
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [userName, setUserName] = useState<string>('');
  const [finalAnswers, setFinalAnswers] = useState<Answers | null>(null);

  // Attempt to load saved data on initial render
  useEffect(() => {
    try {
      const savedName = localStorage.getItem('rwandaQuizUserName');
      if (savedName) {
        setUserName(JSON.parse(savedName));
      }
      const savedLang = localStorage.getItem('rwandaQuizLanguage');
      if (savedLang) {
        setLanguage(JSON.parse(savedLang) as Language);
      }
      const savedAnswers = localStorage.getItem('rwandaQuizFinalAnswers');
      if (savedAnswers) {
        setFinalAnswers(JSON.parse(savedAnswers));
        setAppState(AppState.RESULTS);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      localStorage.clear(); // Clear potentially corrupted data
    }
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
        localStorage.setItem('rwandaQuizLanguage', JSON.stringify(lang));
    } catch (error) {
        console.error("Failed to save language to localStorage", error);
    }
  };

  const handleUserNameChange = (name: string) => {
    setUserName(name);
    try {
        localStorage.setItem('rwandaQuizUserName', JSON.stringify(name));
    } catch (error) {
        console.error("Failed to save user name to localStorage", error);
    }
  }

  const handleQuizComplete = (answers: Answers) => {
    setFinalAnswers(answers);
    setAppState(AppState.RESULTS);
    try {
        localStorage.setItem('rwandaQuizFinalAnswers', JSON.stringify(answers));
        localStorage.removeItem('rwandaQuizProgress');
    } catch (error) {
        console.error("Failed to save final answers", error);
    }
  };
  
  const ui: UiTranslations = UI_TRANSLATIONS[language];

  const restartQuiz = useCallback(() => {
      if (window.confirm(ui.areYouSureRestart)) {
          localStorage.removeItem('rwandaQuizProgress');
          localStorage.removeItem('rwandaQuizFinalAnswers');
          setFinalAnswers(null);
          setAppState(AppState.INSTRUCTIONS);
      }
  }, [ui]);

  const getSavedProgress = () => {
    try {
        const saved = localStorage.getItem('rwandaQuizProgress');
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.COVER:
        return (
          <CoverPage
            ui={ui}
            userName={userName}
            setUserName={handleUserNameChange}
            onStart={() => setAppState(AppState.INSTRUCTIONS)}
          />
        );
      case AppState.INSTRUCTIONS:
        return (
          <InstructionsPage
            ui={ui}
            currentLanguage={language}
            onLanguageChange={handleLanguageChange}
            onBegin={() => setAppState(AppState.QUIZ)}
          />
        );
      case AppState.QUIZ:
        return (
          <QuizPage
            language={language}
            ui={ui}
            onComplete={handleQuizComplete}
            savedProgress={getSavedProgress()}
            onRestart={restartQuiz}
          />
        );
      case AppState.RESULTS:
        if (!finalAnswers) {
            // This case might happen if user had old data, but no final answers.
            // Send back to cover.
            setAppState(AppState.COVER);
            return null;
        }
        return (
          <ResultsPage
            answers={finalAnswers}
            ui={ui}
            language={language}
            userName={userName}
            onRestart={restartQuiz}
          />
        );
      default:
        return <div>Error: Invalid application state.</div>;
    }
  };

  return (
    <div className="bg-gray-100 antialiased" dir={language === Language.AR ? 'rtl' : 'ltr'}>
        {renderContent()}
    </div>
  );
};

export default App;