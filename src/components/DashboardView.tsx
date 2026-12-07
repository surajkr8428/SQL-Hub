import React from 'react';
import { UserProgress, Module } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Award, BookOpen, CheckCircle2, AlertTriangle, Calendar, RefreshCw } from 'lucide-react';

interface DashboardViewProps {
  progress: UserProgress;
  modules: Module[];
  onSelectModule: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  modules,
  onSelectModule,
}) => {
  const totalModules = modules.length;
  const completedModulesCount = progress.completedTopics.length;
  const moduleCompletionPercent = Math.round((completedModulesCount / totalModules) * 100);

  const totalExercises = modules.reduce((sum, m) => sum + m.exercises.length, 0);
  const completedExercisesCount = progress.completedExercises.length;
  const exerciseCompletionPercent = Math.round((completedExercisesCount / totalExercises) * 100);

  const chartData = modules.map((m) => {
    const isCompleted = progress.completedTopics.includes(m.id);
    const score = progress.quizScores[m.id] || 0;
    return {
      name: `M${m.moduleNumber}`,
      fullName: m.title,
      score: score,
      completed: isCompleted ? 100 : 0,
    };
  });

  const weakModules = modules.filter((m) => {
    const score = progress.quizScores[m.id];
    return score !== undefined && score < 75;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Award className="w-6 h-6 text-sky-400" />
          SQL Learning Progress Dashboard
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Real-time metrics tracking module completion, quiz accuracy, and revision readiness.
        </p>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Module Completion</span>
            <BookOpen className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-slate-100">
            {completedModulesCount} / {totalModules}
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-sky-500 h-full" style={{ width: `${moduleCompletionPercent}%` }} />
          </div>
          <p className="text-[11px] text-slate-500 font-medium">{moduleCompletionPercent}% Roadmap Complete</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Exercises Solved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-slate-100">
            {completedExercisesCount} / {totalExercises}
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full" style={{ width: `${exerciseCompletionPercent}%` }} />
          </div>
          <p className="text-[11px] text-slate-500 font-medium">{exerciseCompletionPercent}% Practice Completed</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Logged Mistakes</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-slate-100">
            {progress.mistakes.length}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Log entries recorded in Journal</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Last Revision</span>
            <Calendar className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-base font-bold text-slate-100 font-mono mt-1">
            {progress.lastRevisionDate || 'Today'}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">Spaced Repetition Active</p>
        </div>
      </div>

      {/* Quiz Scores Chart */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-200">Module Quiz Accuracy (%)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                labelStyle={{ color: '#38bdf8' }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.score >= 80 ? '#10b981' : entry.score >= 50 ? '#f59e0b' : '#38bdf8'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weak Topics & Revision Recommendations */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-amber-400" />
          Weak Topics & Recommended Re-Revision
        </h3>

        {weakModules.length === 0 ? (
          <p className="text-xs text-slate-400">
            🎉 Great job! No weak topics detected. Maintain your score above 75% across quizzes.
          </p>
        ) : (
          <div className="space-y-2">
            {weakModules.map((m) => (
              <div
                key={m.id}
                onClick={() => onSelectModule(m.id)}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-amber-500/30 hover:border-amber-500/60 cursor-pointer transition-colors"
              >
                <div>
                  <h4 className="text-xs font-semibold text-amber-300">
                    Module {m.moduleNumber}: {m.title}
                  </h4>
                  <p className="text-[11px] text-slate-400">Quiz score below threshold: {progress.quizScores[m.id]}%</p>
                </div>
                <span className="text-xs font-medium text-amber-400 underline">Re-Revise Module</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
