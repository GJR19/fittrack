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
  const metaName =
    (authUser.user_metadata?.full_name as string | undefined) ||
    authUser.email?.split('@')[0] ||
    'Athlete';
  return {
    id: authUser.id,
    fullName: metaName,
    email: authUser.email ?? '',
    fitnessGoal: 'Build Muscle & Strength',
    preferredWorkoutType: 'Strength Training',
  };
}

async function fetchOrCreateProfile(
  authUser: SupabaseUser
): Promise<UserProfile> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUser.id)
    .maybeSingle();

  if (data) {
    return mapRowToProfile(data as ProfileRow);
  }

  const fallback = fallbackProfileFromAuth(authUser);

  if (!error) {
    const { data: inserted } = await supabase
      .from('profiles')
      .upsert(
        {
          id: fallback.id,
          full_name: fallback.fullName,
          email: fallback.email,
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

  async register(params: {
    fullName: string;
    email: string;
    password: string;
  }): Promise<{
    success: boolean;
    user?: UserProfile;
    needsEmailConfirmation?: boolean;
    error?: string;
  }> {
    const { data, error } = await supabase.auth.signUp({
      email: params.email.trim(),
      password: params.password,
      options: {
        data: {
          full_name: params.fullName.trim(),
        },
      },
    });

    if (error) {
      return { success: false, error: error.message };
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
