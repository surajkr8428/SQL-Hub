export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface QueryResult {
  columns: string[];
  values: any[][];
  error: string | null;
  executionTimeMs: number;
}

export interface Exercise {
  id: string;
  title: string;
  difficulty: Difficulty;
  problemStatement: string;
  businessContext: string;
  targetTables: string[];
  expectedOutputDescription: string;
  hints: string[];
  solutionSQL: string;
  solutionExplanation: string;
  initialQuery?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Module {
  id: string;
  moduleNumber: number;
  title: string;
  description: string;
  cheatsheetSections: string[];
  conceptContent: string;
  quickRevisionContent: string;
  exercises: Exercise[];
  quiz: QuizQuestion[];
}

export interface TableColumnSchema {
  name: string;
  type: string;
  pk: boolean;
  notnull: boolean;
}

export interface TableSchemaInfo {
  tableName: string;
  rowCount: number;
  columns: TableColumnSchema[];
}

export interface UserProgress {
  completedTopics: string[]; // module ids
  completedExercises: string[]; // exercise ids
  quizScores: Record<string, number>; // moduleId -> score %
  mistakes: MistakeEntry[];
  lastRevisionDate: string;
  updatedAt: string;
}

export interface MistakeEntry {
  id: string;
  date: string;
  moduleTitle: string;
  question: string;
  userAttempt: string;
  correctSolution: string;
  errorReason: string;
  learnings: string;
}

export interface InterviewQuestion {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctOptionIndex?: number;
  answer: string;
  explanation: string;
}
