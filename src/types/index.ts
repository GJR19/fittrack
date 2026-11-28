export type ExerciseCategory =
  | 'Chest'
  | 'Back'
  | 'Shoulders'
  | 'Arms'
  | 'Legs'
  | 'Core'
  | 'Cardio'
  | 'Full Body';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type EquipmentType =
  | 'Barbell'
  | 'Dumbbells'
  | 'Bodyweight'
  | 'Machine'
  | 'Kettlebell'
  | 'Pull-up Bar'
  | 'Jump Rope';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: DifficultyLevel;
  description: string;
  targetMuscle: string;
  secondaryMuscles: string[];
  equipment: EquipmentType;
  recommendedSets: number;
  recommendedReps: string;
  isTimed?: boolean;
  instructions: string[];
  imageUrl: string;
  met: number;
}

export interface PlanExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  category: ExerciseCategory;
  sets: number;
  repsOrTime: string;
  targetKg?: number;
  durationMin?: number;
  restSeconds: number;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  description?: string;
  exercises: PlanExercise[];
  createdAt: string;
}

export interface CompletedSetLog {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
}

export interface CompletedExerciseLog {
  exerciseId: string;
  exerciseName: string;
  category: ExerciseCategory;
  sets: CompletedSetLog[];
}

export interface WorkoutSessionRecord {
  id: string;
  planId?: string;
  name: string;
  date: string; // YYYY-MM-DD
  durationSeconds: number;
  estimatedCalories: number;
  exercises: CompletedExerciseLog[];
  notes?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  age?: number;
  heightCm?: number;
  weightKg?: number;
  fitnessGoal: string;
  preferredWorkoutType: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
}
