import { User as SupabaseUser } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';
import { UserProfile } from '../types';

interface ProfileRow {
  id: string;
  full_name: string;
  email: string;
  age: number | null;
  height_cm: number | null;
  weight_kg: number | null;
  fitness_goal: string | null;
  preferred_workout_type: string | null;
}

export interface RegisterParams {
  fullName: string;
  email: string;
  password: string;
  age?: number;
  heightCm?: number;
  weightKg?: number;
  fitnessGoal?: string;
  preferredWorkoutType?: string;
}

function mapRowToProfile(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    age: row.age ?? undefined,
    heightCm: row.height_cm ?? undefined,
    weightKg: row.weight_kg !== null ? Number(row.weight_kg) : undefined,
    fitnessGoal: row.fitness_goal ?? 'Build Muscle & Strength',
    preferredWorkoutType: row.preferred_workout_type ?? 'Strength Training',
  };
}

function fallbackProfileFromAuth(authUser: SupabaseUser): UserProfile {
  const meta = authUser.user_metadata || {};
  const metaName =
    (meta.full_name as string | undefined) ||
    authUser.email?.split('@')[0] ||
    'Athlete';
  return {
    id: authUser.id,
    fullName: metaName,
    email: authUser.email ?? '',
    age: meta.age !== undefined && meta.age !== null ? Number(meta.age) : undefined,
    heightCm:
      meta.height_cm !== undefined && meta.height_cm !== null
        ? Number(meta.height_cm)
        : undefined,
    weightKg:
      meta.weight_kg !== undefined && meta.weight_kg !== null
        ? Number(meta.weight_kg)
        : undefined,
    fitnessGoal:
      (meta.fitness_goal as string | undefined) || 'Build Muscle & Strength',
    preferredWorkoutType:
      (meta.preferred_workout_type as string | undefined) || 'Strength Training',
  };
}

async function fetchOrCreateProfile(
  authUser: SupabaseUser
): Promise<UserProfile> {
  const fallback = fallbackProfileFromAuth(authUser);

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUser.id)
    .maybeSingle();

  if (data) {
    const existing = data as ProfileRow;
    const needsSync =
      (existing.age === null && fallback.age !== undefined) ||
      (existing.height_cm === null && fallback.heightCm !== undefined) ||
      (existing.weight_kg === null && fallback.weightKg !== undefined);

    if (needsSync) {
      const { data: synced } = await supabase
        .from('profiles')
        .update({
          age: existing.age ?? fallback.age ?? null,
          height_cm: existing.height_cm ?? fallback.heightCm ?? null,
          weight_kg: existing.weight_kg ?? fallback.weightKg ?? null,
          fitness_goal: existing.fitness_goal || fallback.fitnessGoal,
          preferred_workout_type:
            existing.preferred_workout_type || fallback.preferredWorkoutType,
        })
        .eq('id', authUser.id)
        .select()
        .maybeSingle();
      if (synced) return mapRowToProfile(synced as ProfileRow);
    }

    return mapRowToProfile(existing);
  }

  if (!error) {
    const { data: inserted } = await supabase
      .from('profiles')
      .upsert(
        {
          id: fallback.id,
          full_name: fallback.fullName,
          email: fallback.email,
          age: fallback.age ?? null,
          height_cm: fallback.heightCm ?? null,
          weight_kg: fallback.weightKg ?? null,
          fitness_goal: fallback.fitnessGoal,
          preferred_workout_type: fallback.preferredWorkoutType,
        },
        { onConflict: 'id' }
      )
      .select()
      .maybeSingle();

    if (inserted) {
      return mapRowToProfile(inserted as ProfileRow);
    }
  }

  return fallback;
}

export const authService = {
  async getCurrentUserProfile(): Promise<UserProfile | null> {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) return null;
    return fetchOrCreateProfile(session.user);
  },

  async login(
    email: string,
    password: string
  ): Promise<{ success: boolean; user?: UserProfile; error?: string }> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user) {
      return {
        success: false,
        error: error?.message || 'Unable to sign in with these credentials.',
      };
    }

    const profile = await fetchOrCreateProfile(data.user);
    return { success: true, user: profile };
  },

  async register(params: RegisterParams): Promise<{
    success: boolean;
    user?: UserProfile;
    needsEmailConfirmation?: boolean;
    error?: string;
  }> {
    const { data, error } = await supabase.auth.signUp({
      email: params.email.trim().toLowerCase(),
      password: params.password,
      options: {
        data: {
          full_name: params.fullName.trim(),
          age: params.age ?? null,
          height_cm: params.heightCm ?? null,
          weight_kg: params.weightKg ?? null,
          fitness_goal: params.fitnessGoal || 'Build Muscle & Strength',
          preferred_workout_type:
            params.preferredWorkoutType || 'Strength Training',
        },
      },
    });

    if (error) {
      const msg = error.message.toLowerCase();
      if (
        msg.includes('already registered') ||
        msg.includes('already exists') ||
        msg.includes('duplicate')
      ) {
        return {
          success: false,
          error: 'Account already exists with this email. Please sign in instead.',
        };
      }
      return { success: false, error: error.message };
    }

    // When email confirmation is enabled in Supabase, signUp with an existing
    // email returns a user object with an empty identities array instead of an error.
    if (
      data.user &&
      Array.isArray(data.user.identities) &&
      data.user.identities.length === 0
    ) {
      return {
        success: false,
        error: 'Account already exists with this email. Please sign in instead.',
      };
    }

    if (!data.session || !data.user) {
      return {
        success: true,
        needsEmailConfirmation: true,
      };
    }

    const profile = await fetchOrCreateProfile(data.user);
    return { success: true, user: profile };
  },

  async sendPasswordResetEmail(
    email: string
  ): Promise<{ success: boolean; error?: string }> {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  },

  async updatePassword(
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  },

  async updateProfile(updated: UserProfile): Promise<UserProfile> {
    const { data, error } = await supabase
      .from('profiles')
      .upsert(
        {
          id: updated.id,
          full_name: updated.fullName,
          email: updated.email,
          age: updated.age ?? null,
          height_cm: updated.heightCm ?? null,
          weight_kg: updated.weightKg ?? null,
          fitness_goal: updated.fitnessGoal,
          preferred_workout_type: updated.preferredWorkoutType,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapRowToProfile(data as ProfileRow);
  },

  async logout(): Promise<void> {
    await supabase.auth.signOut();
  },
};
