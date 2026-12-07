import React from 'react';
import { Database, Moon, Sun, Cloud, CloudOff, User, CheckCircle2, Award } from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
  isCloudSynced: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  darkMode,
  setDarkMode,
  activeTab,
  setActiveTab,
  onOpenAuth,
  isCloudSynced,
}) => {
  const totalTopics = 10;
  const completedCount = progress.completedTopics.length;
  const percent = Math.round((completedCount / totalTopics) * 100);

  return (
    <header className="h-16 bg-slate-800/90 backdrop-blur-md border-b border-slate-700/60 px-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
          <Database className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-slate-100 text-lg leading-tight flex items-center gap-2">
            SQL Revision Lab
            <span className="text-xs bg-sky-500/20 text-sky-400 font-semibold px-2 py-0.5 rounded-full border border-sky-500/30">
              v1.0 WASM
            </span>
          </h1>
          <p className="text-xs text-slate-400">Interactive Learning & Practice System</p>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-700/50">
        <button
          onClick={() => setActiveTab('learn')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'learn' || activeTab === 'practice'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Curriculum & Practice
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'dashboard'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Progress Dashboard
        </button>
        <button
          onClick={() => setActiveTab('interview')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'interview'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Interview Prep Mode
        </button>
        <button
          onClick={() => setActiveTab('mistakes')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'mistakes'
              ? 'bg-sky-500 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Mistakes Log ({progress.mistakes.length})
        </button>
      </nav>

      <div className="flex items-center gap-3">
        {/* Progress Pill */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 border border-slate-700/60 px-3 py-1.5 rounded-lg text-xs">
          <Award className="w-4 h-4 text-amber-400" />
          <span className="text-slate-300 font-medium">Progress: {percent}%</span>
          <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Cloud Sync Status */}
        <button
          onClick={onOpenAuth}
          title={isCloudSynced ? 'Cloud Synced via Supabase' : 'Local Storage Mode (Click to connect Cloud)'}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${
            isCloudSynced
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
              : 'bg-slate-700/40 text-slate-400 border-slate-600/50 hover:bg-slate-700/60'
          }`}
        >
          {isCloudSynced ? <Cloud className="w-3.5 h-3.5 text-emerald-400" /> : <CloudOff className="w-3.5 h-3.5" />}
          <span className="hidden lg:inline">{isCloudSynced ? 'Cloud Synced' : 'Local Mode'}</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg bg-slate-700/40 hover:bg-slate-700/70 border border-slate-600/50 text-slate-300 transition-colors"
          title="Toggle Theme"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
        </button>
      </div>
    </header>
  );
};
