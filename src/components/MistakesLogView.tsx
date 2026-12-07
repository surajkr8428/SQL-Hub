import React, { useState } from 'react';
import { MistakeEntry, UserProgress } from '../types';
import { BookOpen, Plus, Trash2, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';

interface MistakesLogViewProps {
  progress: UserProgress;
  onAddMistake: (entry: MistakeEntry) => void;
  onDeleteMistake: (id: string) => void;
  initialNewEntry?: { question: string; attempt: string; solution: string } | null;
}

export const MistakesLogView: React.FC<MistakesLogViewProps> = ({
  progress,
  onAddMistake,
  onDeleteMistake,
  initialNewEntry,
}) => {
  const [showAddModal, setShowAddModal] = useState(Boolean(initialNewEntry));
  const [moduleTitle, setModuleTitle] = useState('General Query Practice');
  const [question, setQuestion] = useState(initialNewEntry?.question || '');
  const [userAttempt, setUserAttempt] = useState(initialNewEntry?.attempt || '');
  const [correctSolution, setCorrectSolution] = useState(initialNewEntry?.solution || '');
  const [errorReason, setErrorReason] = useState('');
  const [learnings, setLearnings] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: MistakeEntry = {
      id: `mistake_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      moduleTitle,
      question,
      userAttempt,
      correctSolution,
      errorReason,
      learnings,
    };
    onAddMistake(newEntry);
    setShowAddModal(false);
    setQuestion('');
    setUserAttempt('');
    setCorrectSolution('');
    setErrorReason('');
    setLearnings('');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sky-400" />
            Mistakes & Misconceptions Journal
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Log and review incorrect attempts to ensure long-term retention.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          Log New Mistake Entry
        </button>
      </div>

      {/* Add Mistake Form Modal */}
      {showAddModal && (
        <div className="bg-slate-900 border border-sky-500/30 p-5 rounded-xl space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-sky-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400" />
            Log Incorrect Attempt & Learnings
          </h3>

          <form onSubmit={handleSave} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Module / Context Title</label>
              <input
                type="text"
                value={moduleTitle}
                onChange={(e) => setModuleTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Problem Statement / Question</label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 h-16"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-rose-400 mb-1">My Incorrect Attempt</label>
                <textarea
                  value={userAttempt}
                  onChange={(e) => setUserAttempt(e.target.value)}
                  className="w-full bg-slate-950 border border-rose-500/30 font-mono text-rose-300 rounded p-2 h-24"
                />
              </div>
              <div>
                <label className="block text-emerald-400 mb-1">Correct Solution SQL</label>
                <textarea
                  value={correctSolution}
                  onChange={(e) => setCorrectSolution(e.target.value)}
                  className="w-full bg-slate-950 border border-emerald-500/30 font-mono text-emerald-300 rounded p-2 h-24"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-amber-400 mb-1">Why I Made the Mistake</label>
                <input
                  type="text"
                  placeholder="e.g. Forgot that WHERE runs before SELECT column aliases"
                  value={errorReason}
                  onChange={(e) => setErrorReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-sky-400 mb-1">Key Takeaway & Rule</label>
                <input
                  type="text"
                  placeholder="e.g. Always use HAVING for aggregate filters"
                  value={learnings}
                  onChange={(e) => setLearnings(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 rounded text-slate-400 hover:text-slate-200 bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded bg-sky-500 hover:bg-sky-400 text-white font-semibold"
              >
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Entries List */}
      {progress.mistakes.length === 0 ? (
        <div className="border border-slate-800 rounded-xl p-8 bg-slate-900/60 text-center text-slate-400">
          <BookOpen className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm">No mistake entries logged yet.</p>
          <p className="text-xs text-slate-500 mt-1">
            When you run exercise validation and fail, click "+ Log Attempt to Mistakes Journal" to track key learnings!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {progress.mistakes.map((entry) => (
            <div key={entry.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                    {entry.moduleTitle}
                  </span>
                  <span className="text-xs text-slate-500">{entry.date}</span>
                </div>
                <button
                  onClick={() => onDeleteMistake(entry.id)}
                  className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  title="Delete Entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs font-semibold text-slate-200">
                {entry.question}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="bg-rose-500/10 p-2.5 rounded border border-rose-500/20 text-rose-300 overflow-x-auto">
                  <div className="text-[10px] text-rose-400 font-sans font-bold mb-1">Incorrect Attempt:</div>
                  {entry.userAttempt || 'N/A'}
                </div>
                <div className="bg-emerald-500/10 p-2.5 rounded border border-emerald-500/20 text-emerald-300 overflow-x-auto">
                  <div className="text-[10px] text-emerald-400 font-sans font-bold mb-1">Correct Solution:</div>
                  {entry.correctSolution || 'N/A'}
                </div>
              </div>

              {(entry.errorReason || entry.learnings) && (
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs space-y-1">
                  {entry.errorReason && (
                    <p className="text-amber-300">
                      <strong>Reason:</strong> {entry.errorReason}
                    </p>
                  )}
                  {entry.learnings && (
                    <p className="text-sky-300">
                      <strong>Takeaway:</strong> {entry.learnings}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
