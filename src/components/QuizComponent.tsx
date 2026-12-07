import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { HelpCircle, CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';

interface QuizComponentProps {
  moduleId: string;
  questions: QuizQuestion[];
  onQuizComplete: (scorePct: number) => void;
  savedScore?: number;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  questions,
  onQuizComplete,
  savedScore,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions || questions.length === 0) return null;

  const handleSelect = (qId: string, optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    const scorePct = Math.round((correct / questions.length) * 100);
    setSubmitted(true);
    onQuizComplete(scorePct);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-bold text-slate-100">
            Module Knowledge Check Quiz
          </h3>
        </div>

        {savedScore !== undefined && (
          <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-400 px-3 py-1 rounded-lg border border-amber-500/30 text-xs font-semibold">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Highest Score: {savedScore}%</span>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const selected = selectedAnswers[q.id];
          const isCorrect = selected === q.correctIndex;

          return (
            <div key={q.id} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
              <h4 className="text-sm font-semibold text-slate-200">
                Q{idx + 1}. {q.question}
              </h4>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  let optStyle = 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/60';
                  if (selected === optIdx) {
                    optStyle = 'bg-sky-500/20 border-sky-500/40 text-sky-200 font-medium';
                  }
                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      optStyle = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-semibold';
                    } else if (selected === optIdx) {
                      optStyle = 'bg-rose-500/20 border-rose-500/40 text-rose-300';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {submitted && optIdx === q.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      )}
                      {submitted && selected === optIdx && optIdx !== q.correctIndex && (
                        <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-sky-400 block mb-0.5">Explanation:</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-800">
        {submitted ? (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retake Quiz
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="flex items-center gap-2 text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white px-5 py-2 rounded-lg shadow-md transition-all disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            Submit Quiz Answers
          </button>
        )}
      </div>
    </div>
  );
};
