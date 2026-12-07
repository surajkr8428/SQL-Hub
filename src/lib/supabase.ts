import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { UserProgress } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const LOCAL_STORAGE_KEY = 'sql_revision_lab_progress_v1';

export function getLocalProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Failed to read progress from LocalStorage:', e);
  }
  return {
    completedTopics: [],
    completedExercises: [],
    quizScores: {},
    mistakes: [],
    lastRevisionDate: new Date().toISOString().split('T')[0],
    updatedAt: new Date().toISOString(),
  };
}

export function saveLocalProgress(progress: UserProgress): void {
  try {
    progress.updatedAt = new Date().toISOString();
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to write progress to LocalStorage:', e);
  }
}

export async function syncProgressToCloud(progress: UserProgress, userId?: string): Promise<boolean> {
  saveLocalProgress(progress);
  if (!isSupabaseConfigured || !supabase || !userId) return false;

  try {
    const { error } = await supabase.from('user_progress').upsert({
      user_id: userId,
      completed_topics: progress.completedTopics,
      completed_exercises: progress.completedExercises,
      quiz_scores: progress.quizScores,
      mistakes: progress.mistakes,
      last_revision_date: progress.lastRevisionDate,
      updated_at: progress.updatedAt,
    });

    if (error) {
      console.warn('Supabase sync error:', error.message);
      return false;
    }
    return true;
  } catch (e) {
    console.warn('Cloud sync failed, saved locally:', e);
    return false;
  }
}

export async function fetchProgressFromCloud(userId: string): Promise<UserProgress | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) return null;

    return {
      completedTopics: data.completed_topics || [],
      completedExercises: data.completed_exercises || [],
      quizScores: data.quiz_scores || {},
      mistakes: data.mistakes || [],
      lastRevisionDate: data.last_revision_date || new Date().toISOString().split('T')[0],
      updatedAt: data.updated_at || new Date().toISOString(),
    };
  } catch (e) {
    console.error('Error fetching progress from Supabase:', e);
    return null;
  }
}
