import React, { useState } from 'react';
import { Exercise } from '../types';
import { Lightbulb, CheckCircle2, XCircle, HelpCircle, Code2, Sparkles, BookOpen } from 'lucide-react';

interface ExercisePanelProps {
  exercises: Exercise[];
  currentExerciseIndex: number;
  onSelectExercise: (idx: number) => void;
  userSQL: string;
  onRunValidation: (exercise: Exercise) => void;
  validationResult: { isValid: boolean; message: string } | null;
  completedExerciseIds: string[];
  onOpenMistakeLog: (problem: string, attempt: string, solution: string) => void;
}

export const ExercisePanel: React.FC<ExercisePanelProps> = ({
  exercises,
  currentExerciseIndex,
  onSelectExercise,
  userSQL,
  onRunValidation,
  validationResult,
  completedExerciseIds,
  onOpenMistakeLog,
}) => {
  const currentEx = exercises[currentExerciseIndex] || exercises[0];
  const [revealedHintsCount, setRevealedHintsCount] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  if (!currentEx) return null;

  const isCompleted = completedExerciseIds.includes(currentEx.id);

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Intermediate':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Advanced':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      default:
        return 'bg-slate-700 text-slate-300';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
      {/* Exercise Level Selector Tabs */}
      <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {exercises.map((ex, idx) => {
            const isExDone = completedExerciseIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                onClick={() => {
                  onSelectExercise(idx);
                  setRevealedHintsCount(0);
                  setShowSolution(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  idx === currentExerciseIndex
                    ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                    : 'bg-slate-800/60 text-slate-400 border-slate-700/50 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span>L{idx + 1}: {ex.difficulty}</span>
                {isExDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
              </button>
            );
          })}
        </div>

        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getDifficultyBadge(currentEx.difficulty)}`}>
          {currentEx.difficulty} Exercise
        </span>
      </div>

      {/* Exercise Body */}
      <div className="p-4 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            {currentEx.title}
            {isCompleted && (
              <span className="text-xs bg-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Completed
              </span>
            )}
          </h3>
          <p className="text-sm text-slate-300 mt-1 font-medium leading-relaxed">
            {currentEx.problemStatement}
          </p>
        </div>

        {/* Business Context Alert */}
        <div className="bg-sky-500/10 border border-sky-500/20 rounded-lg p-3 text-xs text-sky-300 leading-relaxed">
          <strong className="text-sky-200 block mb-0.5 font-semibold">Business Context:</strong>
          {currentEx.businessContext}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400">Target Tables:</span>
          {currentEx.targetTables.map((tbl) => (
            <span key={tbl} className="bg-slate-800 text-sky-400 font-mono px-2 py-0.5 rounded border border-slate-700/60">
              {tbl}
            </span>
          ))}
        </div>

        {/* Progressive Hints Revealer */}
        <div className="border-t border-slate-800 pt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Progressive Hints ({revealedHintsCount}/{currentEx.hints.length})
            </span>
            {revealedHintsCount < currentEx.hints.length && (
              <button
                onClick={() => setRevealedHintsCount((prev) => Math.min(prev + 1, currentEx.hints.length))}
                className="text-xs text-amber-400 hover:text-amber-300 underline font-medium"
              >
                Reveal Hint {revealedHintsCount + 1}
              </button>
            )}
          </div>

          {revealedHintsCount > 0 && (
            <div className="space-y-1.5 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
              {currentEx.hints.slice(0, revealedHintsCount).map((hint, hIdx) => (
                <div key={hIdx} className="text-xs text-amber-200/90 flex items-start gap-2">
                  <span className="font-bold text-amber-400">#{hIdx + 1}:</span>
                  <span>{hint}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Validation Result Box */}
        {validationResult && (
          <div className={`p-3 rounded-lg border text-xs ${
            validationResult.isValid
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}>
            <div className="flex items-center gap-2 font-semibold">
              {validationResult.isValid ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400" />
              )}
              <span>{validationResult.isValid ? 'Validation Passed!' : 'Validation Failed'}</span>
            </div>
            <p className="mt-1 leading-relaxed">{validationResult.message}</p>

            {!validationResult.isValid && (
              <button
                onClick={() =>
                  onOpenMistakeLog(currentEx.problemStatement, userSQL, currentEx.solutionSQL)
                }
                className="mt-2 text-[11px] bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 px-2.5 py-1 rounded border border-rose-500/40 font-medium transition-colors"
              >
                + Log Attempt to Mistakes Journal
              </button>
            )}
          </div>
        )}

        {/* Validate Button & Solution Toggle */}
        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
          <button
            onClick={() => onRunValidation(currentEx)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg shadow-md transition-all"
          >
            <CheckCircle2 className="w-4 h-4" />
            Validate Exercise Answer
          </button>

          <button
            onClick={() => setShowSolution(!showSolution)}
            className="text-xs text-slate-400 hover:text-slate-200 underline font-medium"
          >
            {showSolution ? 'Hide Solution' : 'Reveal Solution'}
          </button>
        </div>

        {/* Solution Box */}
        {showSolution && (
          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-sky-400 flex items-center gap-1.5">
                <Code2 className="w-4 h-4" />
                Correct Solution SQL
              </span>
            </div>
            <pre className="text-xs font-mono bg-slate-900 p-2.5 rounded border border-slate-800 text-sky-200 overflow-x-auto">
              {currentEx.solutionSQL}
            </pre>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300">Explanation:</strong> {currentEx.solutionExplanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
