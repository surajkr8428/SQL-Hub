import React from 'react';
import { BookOpen, CheckCircle, Circle, PlayCircle, Award, Sparkles } from 'lucide-react';
import { Module, UserProgress } from '../types';

interface SidebarProps {
  modules: Module[];
  activeModuleId: string;
  onSelectModule: (id: string) => void;
  progress: UserProgress;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  activeModuleId,
  onSelectModule,
  progress,
  activeTab,
  setActiveTab,
}) => {
  return (
    <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          SQL Revision Roadmap
        </h2>
        <p className="text-xs text-slate-400">
          10 Comprehensive Modules from Cheatsheet
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-700">
        {modules.map((mod) => {
          const isCompleted = progress.completedTopics.includes(mod.id);
          const isActive = activeModuleId === mod.id && activeTab === 'learn';
          const completedExercisesCount = mod.exercises.filter((ex) =>
            progress.completedExercises.includes(ex.id)
          ).length;

          return (
            <button
              key={mod.id}
              onClick={() => {
                onSelectModule(mod.id);
                setActiveTab('learn');
              }}
              className={`w-full text-left p-3 rounded-xl transition-all border ${
                isActive
                  ? 'bg-sky-500/10 border-sky-500/40 text-sky-400 shadow-sm'
                  : 'bg-slate-800/40 border-slate-800 hover:bg-slate-800/80 text-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono font-bold px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-sky-500 text-white' : 'bg-slate-700 text-slate-300'
                  }`}>
                    M{mod.moduleNumber < 10 ? `0${mod.moduleNumber}` : mod.moduleNumber}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-100 leading-snug line-clamp-1">
                    {mod.title}
                  </h3>
                </div>

                {isCompleted ? (
                  <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
                )}
              </div>

              <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                {mod.description}
              </p>

              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                <span>Exercises: {completedExercisesCount}/{mod.exercises.length}</span>
                {progress.quizScores[mod.id] !== undefined && (
                  <span className="text-amber-400 font-medium">Quiz: {progress.quizScores[mod.id]}%</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation Quick Links */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/40 space-y-1">
        <button
          onClick={() => setActiveTab('interview')}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
            activeTab === 'interview'
              ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Interview Prep Suite</span>
        </button>
      </div>
    </aside>
  );
};
