import React, { useState } from 'react';
import { Database, ChevronDown, ChevronRight, Key, Eye, Table } from 'lucide-react';
import { TableSchemaInfo } from '../types';

interface SchemaExplorerProps {
  schemas: TableSchemaInfo[];
  onSelectQuery: (sql: string) => void;
}

export const SchemaExplorer: React.FC<SchemaExplorerProps> = ({ schemas, onSelectQuery }) => {
  const [expandedTables, setExpandedTables] = useState<Record<string, boolean>>({
    customers: true,
    orders: true,
    employees: true,
  });

  const toggleTable = (tableName: string) => {
    setExpandedTables((prev) => ({ ...prev, [tableName]: !prev[tableName] }));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full">
      <div className="bg-slate-950/80 px-3 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Database className="w-4 h-4 text-sky-400" />
          <span>E-Commerce Database Schema</span>
        </div>
        <span className="text-[11px] bg-slate-800 px-2 py-0.5 rounded text-slate-400">
          8 Tables
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin scrollbar-thumb-slate-700">
        {schemas.map((table) => {
          const isExpanded = Boolean(expandedTables[table.tableName]);

          return (
            <div
              key={table.tableName}
              className="border border-slate-800/80 rounded-lg overflow-hidden bg-slate-950/40"
            >
              <div
                onClick={() => toggleTable(table.tableName)}
                className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-slate-800/50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  <Table className="w-3.5 h-3.5 text-sky-400" />
                  <span className="text-xs font-mono font-semibold text-slate-200">
                    {table.tableName}
                  </span>
                  <span className="text-[10px] text-slate-500 font-normal">
                    ({table.rowCount} rows)
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectQuery(`SELECT * FROM ${table.tableName} LIMIT 10;`);
                  }}
                  title="Inspect First 10 Rows"
                  className="p-1 rounded text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>

              {isExpanded && (
                <div className="bg-slate-900/60 px-3 py-2 border-t border-slate-800/60 space-y-1 text-[11px] font-mono">
                  {table.columns.map((col) => (
                    <div key={col.name} className="flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-1.5">
                        {col.pk ? (
                          <span title="Primary Key">
                            <Key className="w-3 h-3 text-amber-400 flex-shrink-0" />
                          </span>
                        ) : (
                          <span className="w-3 h-3 inline-block" />
                        )}
                        <span className={col.pk ? 'text-amber-300 font-semibold' : 'text-slate-300'}>
                          {col.name}
                        </span>
                      </div>
                      <span className="text-slate-500 text-[10px]">{col.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
