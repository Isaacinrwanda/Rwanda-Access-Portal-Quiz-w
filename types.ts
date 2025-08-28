
export enum Language {
  EN = 'en',
  KIN = 'kin',
  FR = 'fr',
  SW = 'sw',
  ES = 'es',
  AR = 'ar',
  ZH = 'zh',
}

export const LanguageLabels: Record<Language, string> = {
  [Language.EN]: 'English',
  [Language.KIN]: 'Kinyarwanda',
  [Language.FR]: 'Français',
  [Language.SW]: 'Kiswahili',
  [Language.ES]: 'Español',
  [Language.AR]: 'العربية',
  [Language.ZH]: '中文',
};

export interface QuestionTranslation {
  questionText: string;
  options: [string, string, string, string];
  explanation: string;
}

export interface Question {
  id: number;
  translations: Record<Language, QuestionTranslation>;
  correctOptionIndex: number;
}

export type Answers = Record<number, number | null>;

export enum AppState {
  COVER,
  INSTRUCTIONS,
  QUIZ,
  RESULTS,
}

export interface UiTranslations {
  title: string;
  welcomeMessage: string;
  yourName: string;
  startQuiz: string;
  instructionsTitle: string;
  instructions: string[];
  selectLanguage: string;
  beginQuiz: string;
  question: string;
  of: string;
  previous: string;
  next: string;
  submit: string;
  restart: string;
  timeRemaining: string;
  resultsTitle: string;
  yourScore: string;
  passMessage: string;
  failMessage: string;
  passThreshold: string;
  downloadCertificate: string;
  certificateTitle: string;
  certificateOfCompletion: string;
  proudlyPresentedTo: string;
  forSuccessfullyCompleting: string;
  date: string;
  score: string;
  officialSignature: string;
  officialName: string;
  officialTitle: string;
  reviewAnswers: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  unanswered: string;
  areYouSureSubmit: string;
  areYouSureRestart: string;
}