import { supabase } from '../lib/supabaseClient';
import {
  CompletedExerciseLog,
  PlanExercise,
  WorkoutPlan,
  WorkoutSessionRecord,
} from '../types';

interface PlanRow {
  id: string;
  user_id: string;
  name: string;
  date: string;
  description: string | null;
  exercises: PlanExercise[];
  created_at: string;
}

interface SessionRow {
  id: string;
  user_id: string;
  plan_id: string | null;
  name: string;
  date: string;
  duration_seconds: number;
  estimated_calories: number;
  exercises: CompletedExerciseLog[];
  notes: string | null;
  created_at: string;
}

function mapPlanRow(row: PlanRow): WorkoutPlan {
  return {
    id: row.id,
    name: row.name,
    date: row.date,
    description: row.description ?? undefined,
    exercises: Array.isArray(row.exercises) ? row.exercises : [],
    createdAt: row.created_at,
  };
}

function mapSessionRow(row: SessionRow): WorkoutSessionRecord {
  return {
    id: row.id,
    planId: row.plan_id ?? undefined,
    name: row.name,
    date: row.date,
    durationSeconds: row.duration_seconds,
    estimatedCalories: row.estimated_calories,
    exercises: Array.isArray(row.exercises) ? row.exercises : [],
    notes: row.notes ?? undefined,
  };
}

export const workoutService = {
  async fetchPlans(userId: string): Promise<WorkoutPlan[]> {
    const { data, error } = await supabase
      .from('workout_plans')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return (data as PlanRow[]).map(mapPlanRow);
  },

  async createPlan(
    userId: string,
    plan: Omit<WorkoutPlan, 'id' | 'createdAt'>
  ): Promise<WorkoutPlan> {
    const { data, error } = await supabase
      .from('workout_plans')
      .insert({
        user_id: userId,
        name: plan.name,
        date: plan.date,
        description: plan.description ?? null,
        exercises: plan.exercises,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapPlanRow(data as PlanRow);
  },

  async updatePlan(userId: string, updated: WorkoutPlan): Promise<WorkoutPlan> {
    const { data, error } = await supabase
      .from('workout_plans')
      .update({
        name: updated.name,
        date: updated.date,
        description: updated.description ?? null,
        exercises: updated.exercises,
      })
      .eq('id', updated.id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapPlanRow(data as PlanRow);
  },

  async deletePlan(userId: string, planId: string): Promise<void> {
    const { error } = await supabase
      .from('workout_plans')
      .delete()
      .eq('id', planId)
      .eq('user_id', userId);

    if (error) {
      throw new Error(error.message);
    }
  },

  async fetchHistory(userId: string): Promise<WorkoutSessionRecord[]> {
    const { data, error } = await supabase
      .from('workout_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return (data as SessionRow[]).map(mapSessionRow);
  },

  async addWorkoutSession(
    userId: string,
    session: Omit<WorkoutSessionRecord, 'id'>
  ): Promise<WorkoutSessionRecord> {
    const isUuid =
      session.planId &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        session.planId
      );

    const { data, error } = await supabase
      .from('workout_sessions')
      .insert({
        user_id: userId,
        plan_id: isUuid ? session.planId : null,
        name: session.name,
        date: session.date,
        duration_seconds: session.durationSeconds,
        estimated_calories: session.estimatedCalories,
        exercises: session.exercises,
        notes: session.notes ?? null,
      })
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapSessionRow(data as SessionRow);
  },

  async updateWorkoutSession(
    userId: string,
    updated: WorkoutSessionRecord
  ): Promise<WorkoutSessionRecord> {
    const { data, error } = await supabase
      .from('workout_sessions')
      .update({
        name: updated.name,
        date: updated.date,
        duration_seconds: updated.durationSeconds,
        estimated_calories: updated.estimatedCalories,
        exercises: updated.exercises,
        notes: updated.notes ?? null,
      })
      .eq('id', updated.id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapSessionRow(data as SessionRow);
  },

  async deleteWorkoutSession(userId: string, id: string): Promise<void> {
    const { error } = await supabase
      .from('workout_sessions')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      throw new Error(error.message);
    }
  },
};
