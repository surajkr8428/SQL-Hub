import React, { useState, useEffect } from 'react';
import { INTERVIEW_QUESTIONS } from '../data/interviewData';
import { Sparkles, Timer, Award, HelpCircle, CheckCircle2, ChevronDown, ChevronRight, Play } from 'lucide-react';

export const InterviewPrepView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'conceptual' | 'prediction' | 'mock'>('conceptual');
  const [expandedId, setExpandedId] = useState<string | null>('iq_1');

  // Timed Mock Test State
  const [testActive, setTestActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5400); // 90 minutes in seconds
  const [mockAnswers, setMockAnswers] = useState<Record<number, string>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);

  useEffect(() => {
    let timer: any = null;
    if (testActive && !testSubmitted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [testActive, testSubmitted, timeLeft]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const startMockTest = () => {
    setTestActive(true);
    setTestSubmitted(false);
    setTimeLeft(5400);
    setMockAnswers({});
  };

  const submitMockTest = () => {
    setTestSubmitted(true);
    setTestActive(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-4 gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-400" />
            SQL Technical Interview Masterclass
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Top 50 interview questions, output prediction traps, and a timed 90-minute technical assessment.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab('conceptual')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'conceptual'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Core Q&As
          </button>
          <button
            onClick={() => setActiveSubTab('prediction')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'prediction'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Output Prediction
          </button>
          <button
            onClick={() => setActiveSubTab('mock')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'mock'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Timed Mock Test
          </button>
        </div>
      </div>

      {/* Conceptual Tab */}
      {activeSubTab === 'conceptual' && (
        <div className="space-y-3">
          {INTERVIEW_QUESTIONS.filter((q) => !q.options).map((iq) => {
            const isExpanded = expandedId === iq.id;
            return (
              <div
                key={iq.id}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : iq.id)}
                  className="w-full text-left p-4 flex items-center justify-between hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded">
                          {iq.category}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500">
                          {iq.difficulty}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-200 mt-1">
                        {iq.question}
                      </h3>
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 bg-slate-950/60 border-t border-slate-800 space-y-3 text-xs leading-relaxed text-slate-300">
                    <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-lg">
                      <strong className="text-indigo-300 block mb-1">Standard Answer:</strong>
                      {iq.answer}
                    </div>

                    {iq.codeSnippet && (
                      <div>
                        <strong className="text-slate-400 block mb-1">Code Pattern:</strong>
                        <pre className="bg-slate-900 p-3 rounded border border-slate-800 text-sky-300 font-mono overflow-x-auto">
                          {iq.codeSnippet}
                        </pre>
                      </div>
                    )}

                    <p className="text-slate-400">
                      <strong className="text-slate-300">Technical Context:</strong> {iq.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Output Prediction Tab */}
      {activeSubTab === 'prediction' && (
        <div className="space-y-4">
          {INTERVIEW_QUESTIONS.filter((q) => q.options).map((iq) => (
            <div key={iq.id} className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
              <span className="text-[10px] font-bold uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">
                Output Prediction Puzzle
              </span>
              <h3 className="text-sm font-semibold text-slate-100">{iq.question}</h3>

              <div className="space-y-2">
                {iq.options?.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border text-xs font-mono transition-colors ${
                      idx === iq.correctOptionIndex
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    Option {idx + 1}: {opt}
                  </div>
                ))}
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
                <strong className="text-emerald-400 block mb-0.5">Correct Output & Reason:</strong>
                {iq.explanation}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Timed Mock Test Tab */}
      {activeSubTab === 'mock' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Timer className="w-5 h-5 text-indigo-400" />
                Timed 90-Minute Realistic Technical Assessment
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Simulates a live technical screen with 5 multi-part analytical questions.
              </p>
            </div>

            {testActive && (
              <div className="flex items-center gap-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1.5 rounded-lg text-sm font-mono font-bold">
                <Timer className="w-4 h-4 text-indigo-400" />
                <span>Time Remaining: {formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          {!testActive && !testSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <Award className="w-12 h-12 text-indigo-400 mx-auto" />
              <div className="max-w-md mx-auto space-y-2">
                <h4 className="text-sm font-bold text-slate-200">Ready to start your mock exam?</h4>
                <p className="text-xs text-slate-400">
                  You will have 90 minutes to complete 5 real-world technical interview scenario questions.
                </p>
              </div>
              <button
                onClick={startMockTest}
                className="inline-flex items-center gap-2 text-xs font-semibold bg-gradient-to-r from-indigo-500 to-sky-500 hover:from-indigo-400 hover:to-sky-400 text-white px-6 py-2.5 rounded-lg shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Timed Exam
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-sky-400">Question 1: Departmental Compensation Metrics</h4>
                  <p className="text-xs text-slate-300">
                    Write a query to display department_name, count of staff, total payroll, average salary, and max-min salary difference.
                  </p>
                  <textarea
                    value={mockAnswers[1] || ''}
                    onChange={(e) => setMockAnswers({ ...mockAnswers, 1: e.target.value })}
                    disabled={testSubmitted}
                    placeholder="Write your SQL solution here..."
                    className="w-full h-24 bg-slate-900 border border-slate-800 rounded p-2 text-xs font-mono text-sky-200 focus:outline-none"
                  />
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-sky-400">Question 2: 2nd Most Expensive Item per Order</h4>
                  <p className="text-xs text-slate-300">
                    Find the 2nd most expensive line item per order using ROW_NUMBER() or DENSE_RANK().
                  </p>
                  <textarea
                    value={mockAnswers[2] || ''}
                    onChange={(e) => setMockAnswers({ ...mockAnswers, 2: e.target.value })}
                    disabled={testSubmitted}
                    placeholder="Write your SQL solution here..."
                    className="w-full h-24 bg-slate-900 border border-slate-800 rounded p-2 text-xs font-mono text-sky-200 focus:outline-none"
                  />
                </div>
              </div>

              {!testSubmitted ? (
                <button
                  onClick={submitMockTest}
                  className="flex items-center gap-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Mock Assessment
                </button>
              ) : (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs space-y-2">
                  <div className="font-bold text-sm">Assessment Submitted Successfully!</div>
                  <p>Your answers have been recorded. Review sample solutions against your attempts in Module 10.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
