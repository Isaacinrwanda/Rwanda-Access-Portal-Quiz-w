
import React, { useRef } from 'react';
import { Answers, Language, Question, UiTranslations } from '../types.ts';
import { QUIZ_QUESTIONS } from '../data/quizData.ts';
import Icon from './Icon.tsx';
import Certificate from './Certificate.tsx';

interface ResultsPageProps {
  answers: Answers;
  ui: UiTranslations;
  language: Language;
  userName: string;
  onRestart: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ answers, ui, language, userName, onRestart }) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  
  const score = React.useMemo(() => {
    let correctAnswers = 0;
    QUIZ_QUESTIONS.forEach((q, index) => {
      if (q.correctOptionIndex === answers[index]) {
        correctAnswers++;
      }
    });
    return (correctAnswers / QUIZ_QUESTIONS.length) * 100;
  }, [answers]);

  const passed = score >= 60;

  const handleDownloadPdf = async () => {
    const { jsPDF } = (window as any).jspdf;
    const html2canvas = (window as any).html2canvas;

    if (!certificateRef.current || !jsPDF || !html2canvas) return;

    const canvas = await html2canvas(certificateRef.current, { scale: 3 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`Certificate_${userName.replace(/ /g, '_')}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-rwanda-blue mb-4">{ui.resultsTitle}</h1>
          <p className="text-lg text-gray-600 mb-4">{ui.yourScore}:</p>
          <p className={`text-6xl font-bold mb-4 ${passed ? 'text-rwanda-green' : 'text-red-600'}`}>
            {score.toFixed(0)}%
          </p>
          {passed ? (
            <p className="text-xl text-green-700 bg-green-100 p-3 rounded-lg">{ui.passMessage}</p>
          ) : (
            <p className="text-xl text-red-700 bg-red-100 p-3 rounded-lg">{ui.failMessage}</p>
          )}
        </div>

        {passed ? (
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200 mb-8">
            <Certificate ref={certificateRef} ui={ui} userName={userName} score={score} />
            <div className="text-center mt-8">
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center justify-center px-6 py-3 font-bold text-white bg-rwanda-blue rounded-lg shadow-lg hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105"
              >
                <Icon name="download" className="w-5 h-5 mr-2" />
                {ui.downloadCertificate}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center mb-8">
            <button
              onClick={onRestart}
              className="inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-rwanda-green rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-transform transform hover:scale-105"
            >
              <Icon name="restart" className="w-6 h-6 mr-2" />
              {ui.restart}
            </button>
          </div>
        )}

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">{ui.reviewAnswers}</h2>
          <div className="space-y-6">
            {QUIZ_QUESTIONS.map((q: Question, index: number) => {
              const userAnswerIndex = answers[index];
              const isCorrect = q.correctOptionIndex === userAnswerIndex;
              const qTranslation = q.translations[language];
              const correctOptionText = qTranslation.options[q.correctOptionIndex];
              const userAnswerText = userAnswerIndex != null ? qTranslation.options[userAnswerIndex] : ui.unanswered;

              return (
                <div key={q.id} className="p-4 border rounded-lg bg-gray-50">
                  <p className="font-bold text-gray-800 mb-2">
                    {`${ui.question} ${index + 1}: ${qTranslation.questionText}`}
                  </p>
                  <div className={`p-2 rounded mb-2 flex items-start ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    <Icon name={isCorrect ? 'check' : 'x'} className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                    <p>
                      <span className="font-semibold">{ui.yourAnswer}:</span> {userAnswerText}
                    </p>
                  </div>
                  {!isCorrect && (
                     <div className="p-2 rounded mb-2 bg-green-100 text-green-800 flex items-start">
                        <Icon name="check" className="w-5 h-5 mr-2 mt-1 flex-shrink-0" />
                        <p>
                            <span className="font-semibold">{ui.correctAnswer}:</span> {correctOptionText}
                        </p>
                    </div>
                  )}
                  <div className="p-2 rounded bg-yellow-100 text-yellow-800">
                    <p><span className="font-semibold">{ui.explanation}:</span> {qTranslation.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;