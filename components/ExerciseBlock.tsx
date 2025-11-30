import React, { useState } from 'react';
import { QuizQuestion, LocalizedText, Language } from '../types';
import { UI_LABELS } from '../data';
import { CheckCircle, XCircle } from 'lucide-react';

interface QuizProps {
  question: QuizQuestion;
  lang: Language;
}

export const QuizCard: React.FC<QuizProps> = ({ question, lang }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isCorrect = selected === question.correctAnswer;

  const handleSubmit = () => {
    if (selected !== null) setIsSubmitted(true);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-4">
      <p className="text-lg font-medium text-gray-800 mb-4">{question.question}</p>
      <div className="space-y-2 mb-4">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (!isSubmitted) setSelected(idx);
            }}
            disabled={isSubmitted}
            className={`w-full text-left p-3 rounded-md border transition-colors ${
              isSubmitted
                ? idx === question.correctAnswer
                  ? 'bg-green-100 border-green-500 text-green-800'
                  : idx === selected
                  ? 'bg-red-100 border-red-500 text-red-800'
                  : 'bg-gray-50 border-gray-200'
                : selected === idx
                ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500'
                : 'hover:bg-gray-50 border-gray-200'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      
      {!isSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium disabled:opacity-50 hover:bg-blue-700 transition"
        >
          {UI_LABELS.common.check[lang]}
        </button>
      ) : (
        <div className={`mt-2 p-3 rounded-md flex items-start gap-2 ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
          {isCorrect ? <CheckCircle className="text-green-600 mt-1 w-5 h-5" /> : <XCircle className="text-red-600 mt-1 w-5 h-5" />}
          <div>
            <p className={`font-bold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
              {isCorrect ? UI_LABELS.common.correct[lang] : UI_LABELS.common.incorrect[lang]}
            </p>
            <p className="text-gray-700 text-sm mt-1">{question.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

interface RevealProps {
  prompt: string;
  answer: string;
  lang: Language;
}

export const RevealCard: React.FC<RevealProps> = ({ prompt, answer, lang }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="flex-1 font-medium text-gray-800">{prompt}</div>
      <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="text-sm text-blue-600 font-semibold hover:underline"
        >
          {isVisible ? UI_LABELS.common.hideAnswer[lang] : UI_LABELS.common.showAnswer[lang]}
        </button>
        {isVisible && (
          <div className="text-sm text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded w-full sm:w-auto text-right">
            {answer}
          </div>
        )}
      </div>
    </div>
  );
};