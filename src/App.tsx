import React, { useState, useEffect } from 'react';
import { CURRICULUM_DATA } from './data/curriculumData';
import {
  initDatabase,
  executeQuery,
  getDatabaseSchema,
  validateUserQuery,
  resetDatabase,
} from './lib/sqliteEngine';
import {
  getLocalProgress,
  saveLocalProgress,
  syncProgressToCloud,
  isSupabaseConfigured,
} from './lib/supabase';
import { UserProgress, QueryResult, TableSchemaInfo, MistakeEntry } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { SQLEditor } from './components/SQLEditor';
import { ResultTable } from './components/ResultTable';
import { SchemaExplorer } from './components/SchemaExplorer';
import { ExercisePanel } from './components/ExercisePanel';
import { ConceptViewer } from './components/ConceptViewer';
import { QuizComponent } from './components/QuizComponent';
import { DashboardView } from './components/DashboardView';
import { MistakesLogView } from './components/MistakesLogView';
import { InterviewPrepView } from './components/InterviewPrepView';
import { AuthModal } from './components/AuthModal';
import { BookOpen, Code2, HelpCircle, Database, CheckCircle2 } from 'lucide-react';

export function App() {
  const [dbReady, setDbReady] = useState(false);
  const [schemas, setSchemas] = useState<TableSchemaInfo[]>([]);
  const [activeTab, setActiveTab] = useState<string>('learn');
  const [activeModuleId, setActiveModuleId] = useState<string>('module_01');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
  const [subTab, setSubTab] = useState<'notes' | 'practice' | 'quiz'>('notes');

  const [editorSQL, setEditorSQL] = useState<string>('SELECT * FROM customers LIMIT 5;');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [validationResult, setValidationResult] = useState<{ isValid: boolean; message: string } | null>(null);

  const [progress, setProgress] = useState<UserProgress>(getLocalProgress());
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [currentUserId, setCurrentUserId] = useState<string | undefined>(undefined);
  const [initialMistakeData, setInitialMistakeData] = useState<{ question: string; attempt: string; solution: string } | null>(null);

  const currentModule = CURRICULUM_DATA.find((m) => m.id === activeModuleId) || CURRICULUM_DATA[0];

  useEffect(() => {
    async function setupDB() {
      const ok = await initDatabase();
      if (ok) {
        setDbReady(true);
        setSchemas(getDatabaseSchema());
      }
    }
    setupDB();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleRunQuery = () => {
    if (!editorSQL.trim()) return;
    const res = executeQuery(editorSQL);
    setQueryResult(res);
    setValidationResult(null);
  };

  const handleResetQuery = () => {
    setEditorSQL('SELECT * FROM customers LIMIT 5;');
    setQueryResult(null);
    setValidationResult(null);
  };

  const handleRunValidation = (exercise: any) => {
    const res = validateUserQuery(editorSQL, exercise.solutionSQL);
    setQueryResult(res.userResult);
    setValidationResult({ isValid: res.isValid, message: res.message });

    if (res.isValid) {
      if (!progress.completedExercises.includes(exercise.id)) {
        const updated = {
          ...progress,
          completedExercises: [...progress.completedExercises, exercise.id],
        };
        setProgress(updated);
        syncProgressToCloud(updated, currentUserId);
      }
    }
  };

  const handleMarkModuleComplete = (moduleId: string) => {
    const isDone = progress.completedTopics.includes(moduleId);
    const updatedTopics = isDone
      ? progress.completedTopics.filter((id) => id !== moduleId)
      : [...progress.completedTopics, moduleId];

    const updated = { ...progress, completedTopics: updatedTopics };
    setProgress(updated);
    syncProgressToCloud(updated, currentUserId);
  };

  const handleQuizScore = (scorePct: number) => {
    const updatedScores = { ...progress.quizScores, [activeModuleId]: scorePct };
    const updated = { ...progress, quizScores: updatedScores };
    setProgress(updated);
    syncProgressToCloud(updated, currentUserId);
  };

  const handleAddMistake = (entry: MistakeEntry) => {
    const updatedMistakes = [entry, ...progress.mistakes];
    const updated = { ...progress, mistakes: updatedMistakes };
    setProgress(updated);
    syncProgressToCloud(updated, currentUserId);
    setInitialMistakeData(null);
  };

  const handleDeleteMistake = (id: string) => {
    const updatedMistakes = progress.mistakes.filter((m) => m.id !== id);
    const updated = { ...progress, mistakes: updatedMistakes };
    setProgress(updated);
    syncProgressToCloud(updated, currentUserId);
  };

  const handleOpenMistakeLogWithData = (question: string, attempt: string, solution: string) => {
    setInitialMistakeData({ question, attempt, solution });
    setActiveTab('mistakes');
  };

  const handleSelectTableQuery = (sql: string) => {
    setEditorSQL(sql);
    const res = executeQuery(sql);
    setQueryResult(res);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar
        progress={progress}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setAuthModalOpen(true)}
        isCloudSynced={Boolean(currentUserId && isSupabaseConfigured)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          modules={CURRICULUM_DATA}
          activeModuleId={activeModuleId}
          onSelectModule={(id) => {
            setActiveModuleId(id);
            setCurrentExerciseIndex(0);
            setValidationResult(null);
          }}
          progress={progress}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-950/60 p-4">
          {activeTab === 'dashboard' && (
            <DashboardView
              progress={progress}
              modules={CURRICULUM_DATA}
              onSelectModule={(id) => {
                setActiveModuleId(id);
                setActiveTab('learn');
              }}
            />
          )}

          {activeTab === 'mistakes' && (
            <MistakesLogView
              progress={progress}
              onAddMistake={handleAddMistake}
              onDeleteMistake={handleDeleteMistake}
              initialNewEntry={initialMistakeData}
            />
          )}

          {activeTab === 'interview' && <InterviewPrepView />}

          {(activeTab === 'learn' || activeTab === 'practice') && (
            <div className="max-w-7xl mx-auto space-y-4">
              {/* Module Header Bar */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold bg-sky-500 text-white px-2 py-0.5 rounded">
                      Module {currentModule.moduleNumber}
                    </span>
                    <h2 className="text-lg font-bold text-slate-100">
                      {currentModule.title}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {currentModule.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setSubTab('notes')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      subTab === 'notes'
                        ? 'bg-sky-500 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    1. Learn Concept
                  </button>
                  <button
                    onClick={() => setSubTab('practice')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      subTab === 'practice'
                        ? 'bg-sky-500 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    2. Practice SQL
                  </button>
                  <button
                    onClick={() => setSubTab('quiz')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      subTab === 'quiz'
                        ? 'bg-sky-500 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    3. Quiz
                  </button>
                </div>
              </div>

              {/* Sub-Tab 1: Learn Concept Notes */}
              {subTab === 'notes' && (
                <ConceptViewer
                  module={currentModule}
                  onMarkModuleComplete={handleMarkModuleComplete}
                  isCompleted={progress.completedTopics.includes(currentModule.id)}
                />
              )}

              {/* Sub-Tab 2: Interactive SQL Practice Engine */}
              {subTab === 'practice' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left Column: Exercises & Validation */}
                  <div className="lg:col-span-6 space-y-4">
                    <ExercisePanel
                      exercises={currentModule.exercises}
                      currentExerciseIndex={currentExerciseIndex}
                      onSelectExercise={(idx) => {
                        setCurrentExerciseIndex(idx);
                        const ex = currentModule.exercises[idx];
                        if (ex?.initialQuery) {
                          setEditorSQL(ex.initialQuery);
                        }
                      }}
                      userSQL={editorSQL}
                      onRunValidation={handleRunValidation}
                      validationResult={validationResult}
                      completedExerciseIds={progress.completedExercises}
                      onOpenMistakeLog={handleOpenMistakeLogWithData}
                    />
                  </div>

                  {/* Right Column: Code Editor & Result Output & Schema Explorer */}
                  <div className="lg:col-span-6 space-y-4">
                    <SQLEditor
                      value={editorSQL}
                      onChange={setEditorSQL}
                      onRun={handleRunQuery}
                      onReset={handleResetQuery}
                    />

                    <ResultTable result={queryResult} />

                    <SchemaExplorer
                      schemas={schemas}
                      onSelectQuery={handleSelectTableQuery}
                    />
                  </div>
                </div>
              )}

              {/* Sub-Tab 3: Module Quiz */}
              {subTab === 'quiz' && (
                <QuizComponent
                  moduleId={currentModule.id}
                  questions={currentModule.quiz}
                  onQuizComplete={handleQuizScore}
                  savedScore={progress.quizScores[currentModule.id]}
                />
              )}
            </div>
          )}
        </main>
      </div>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(uId) => setCurrentUserId(uId)}
      />
    </div>
  );
}
