import React, { useEffect, useRef } from 'react';
import { Play, RotateCcw, Sparkles, Terminal } from 'lucide-react';

interface SQLEditorProps {
  value: string;
  onChange: (val: string) => void;
  onRun: () => void;
  onReset: () => void;
  isLoading?: boolean;
}

export const SQLEditor: React.FC<SQLEditorProps> = ({
  value,
  onChange,
  onRun,
  onReset,
  isLoading,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
    }
  };

  const formatSQL = () => {
    const formatted = value
      .replace(/\s+/g, ' ')
      .replace(/\s*,/g, ',')
      .replace(
        /\b(SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|WITH|UNION|INSERT INTO|UPDATE|DELETE FROM)\b/gi,
        '\n$1'
      )
      .trim();
    onChange(formatted);
  };

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900 overflow-hidden flex flex-col shadow-inner">
      {/* Editor Top Bar */}
      <div className="bg-slate-950/80 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Terminal className="w-4 h-4 text-sky-400" />
          <span>Interactive SQL Editor</span>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">(Press Ctrl+Enter to Run)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={formatSQL}
            className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 px-2.5 py-1 rounded border border-slate-700/50 transition-colors"
            title="Format SQL Code"
          >
            <Sparkles className="w-3 h-3 text-indigo-400" />
            Format
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 px-2.5 py-1 rounded border border-slate-700/50 transition-colors"
            title="Reset Editor"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>

          <button
            onClick={onRun}
            disabled={isLoading}
            className="flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 px-3.5 py-1 rounded-lg shadow-md shadow-sky-500/20 transition-all disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Run Query
          </button>
        </div>
      </div>

      {/* Code Textarea */}
      <div className="relative font-mono text-sm bg-slate-950/90 min-h-[140px] flex">
        <div className="w-10 bg-slate-950/60 border-r border-slate-800/60 py-3 text-right pr-2 text-xs text-slate-600 select-none">
          {value.split('\n').map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write your SQL query here... e.g. SELECT * FROM customers LIMIT 5;"
          className="w-full h-36 bg-transparent p-3 text-sky-200 placeholder-slate-600 focus:outline-none resize-y font-mono leading-relaxed selection:bg-sky-500/30"
          spellCheck={false}
        />
      </div>
    </div>
  );
};
