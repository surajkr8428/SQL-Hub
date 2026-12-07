import React from 'react';
import { Table, Download, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { QueryResult } from '../types';

interface ResultTableProps {
  result: QueryResult | null;
}

export const ResultTable: React.FC<ResultTableProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="h-48 border border-slate-800 rounded-xl bg-slate-900/60 flex flex-col items-center justify-center text-slate-500 p-4">
        <Table className="w-8 h-8 mb-2 stroke-1 text-slate-600" />
        <p className="text-xs">Query results will appear here after clicking "Run Query"</p>
      </div>
    );
  }

  if (result.error) {
    return (
      <div className="border border-red-500/30 rounded-xl bg-red-500/10 p-4 text-red-400">
        <div className="flex items-center gap-2 mb-2 font-medium text-sm">
          <AlertCircle className="w-4 h-4 text-red-400" />
          <span>SQL Execution Error</span>
        </div>
        <pre className="text-xs font-mono bg-slate-950/60 p-3 rounded-lg border border-red-500/20 text-red-300 overflow-x-auto whitespace-pre-wrap">
          {result.error}
        </pre>
      </div>
    );
  }

  const downloadCSV = () => {
    if (!result.columns.length || !result.values.length) return;
    const csvContent = [
      result.columns.join(','),
      ...result.values.map((row) =>
        row
          .map((cell) =>
            cell === null
              ? ''
              : typeof cell === 'string'
              ? `"${cell.replace(/"/g, '""')}"`
              : cell
          )
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `query_result_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900 overflow-hidden flex flex-col">
      {/* Table Header Controls */}
      <div className="bg-slate-950/60 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Query Executed
          </span>
          <span className="text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            {result.executionTimeMs} ms
          </span>
          <span className="text-slate-400">
            {result.values.length} {result.values.length === 1 ? 'row' : 'rows'} returned
          </span>
        </div>

        {result.values.length > 0 && (
          <button
            onClick={downloadCSV}
            className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors bg-slate-800/60 hover:bg-slate-800 px-2.5 py-1 rounded border border-slate-700/50"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        )}
      </div>

      {/* Result Grid */}
      {result.columns.length === 0 ? (
        <div className="p-6 text-center text-slate-400 text-xs">
          Query executed successfully (0 columns returned / non-SELECT statement).
        </div>
      ) : (
        <div className="overflow-x-auto max-h-72 scrollbar-thin scrollbar-thumb-slate-700">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-300 font-mono">
                <th className="py-2.5 px-3 border-r border-slate-800 w-10 text-center text-slate-500 font-normal">
                  #
                </th>
                {result.columns.map((col, idx) => (
                  <th key={idx} className="py-2.5 px-3 border-r border-slate-800 font-semibold text-sky-400">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200 font-mono">
              {result.values.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-2 px-3 border-r border-slate-800 text-center text-slate-500 text-[11px]">
                    {rIdx + 1}
                  </td>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="py-2 px-3 border-r border-slate-800/60 whitespace-nowrap">
                      {cell === null ? (
                        <span className="text-amber-500/80 italic text-[11px]">NULL</span>
                      ) : (
                        String(cell)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
