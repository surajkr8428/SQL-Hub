import React, { useState } from 'react';
import { BookOpen, Sparkles, FileText, Bookmark } from 'lucide-react';
import { Module } from '../types';

interface ConceptViewerProps {
  module: Module;
  onMarkModuleComplete: (moduleId: string) => void;
  isCompleted: boolean;
}

export const ConceptViewer: React.FC<ConceptViewerProps> = ({
  module,
  onMarkModuleComplete,
  isCompleted,
}) => {
  const [activeTab, setActiveTab] = useState<'notes' | 'quick'>('notes');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full">
      {/* Header Tabs */}
      <div className="bg-slate-950/80 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              activeTab === 'notes'
                ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                : 'bg-slate-800/60 text-slate-400 border-slate-700/50 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Detailed Concept Notes
          </button>
          <button
            onClick={() => setActiveTab('quick')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              activeTab === 'quick'
                ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/20'
                : 'bg-slate-800/60 text-slate-400 border-slate-700/50 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Quick Revision & Tips
          </button>
        </div>

        <button
          onClick={() => onMarkModuleComplete(module.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
            isCompleted
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
              : 'bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white border-slate-700'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{isCompleted ? 'Module Marked Complete' : 'Mark Module Complete'}</span>
        </button>
      </div>

      {/* Content View */}
      <div className="p-6 overflow-y-auto flex-1 max-h-[600px] scrollbar-thin scrollbar-thumb-slate-700 text-slate-300 font-sans leading-relaxed space-y-4">
        {activeTab === 'notes' ? (
          <div className="prose prose-invert prose-slate max-w-none text-xs sm:text-sm whitespace-pre-line">
            {module.conceptContent}
          </div>
        ) : (
          <div className="prose prose-invert prose-slate max-w-none text-xs sm:text-sm whitespace-pre-line">
            {module.quickRevisionContent}
          </div>
        )}
      </div>
    </div>
  );
};
