import { UserProfile, WorkoutPlan, WorkoutSessionRecord } from '../types';
import { getRelativeIsoDate, getTodayIsoDate } from '../utils/formatters';

export const DEMO_USER: UserProfile = {
  id: 'demo-athlete-01',
  fullName: 'Alex Athlete',
  email: 'demo@fittrack.app',
  age: 28,
  heightCm: 178,
  weightKg: 76,
  fitnessGoal: 'Build Muscle & Strength',
  preferredWorkoutType: 'Strength Training',
};

export const INITIAL_DEMO_PLANS: WorkoutPlan[] = [
  {
    id: 'plan-push-day',
    name: 'Push Day — Strength',
    date: getTodayIsoDate(),
    description: 'Heavy pressing work — chest, shoulders and triceps.',
    createdAt: getRelativeIsoDate(-5),
    exercises: [
      {
        id: 'pe-1',
        exerciseId: 'barbell-bench-press',
        exerciseName: 'Barbell Bench Press',
        category: 'Chest',
        sets: 4,
        repsOrTime: '6-8',
        targetKg: 80,
        restSeconds: 120,
      },
      {
        id: 'pe-2',
        exerciseId: 'arnold-press',
        exerciseName: 'Arnold Press',
        category: 'Shoulders',
        sets: 3,
        repsOrTime: '8-12',
        targetKg: 20,
        restSeconds: 90,
      },
      {
        id: 'pe-3',
        exerciseId: 'incline-dumbbell-press',
        exerciseName: 'Incline Dumbbell Press',
        category: 'Chest',
        sets: 3,
        repsOrTime: '10',
        targetKg: 28,
        restSeconds: 90,
      },
      {
        id: 'pe-4',
        exerciseId: 'tricep-pushdown',
        exerciseName: 'Tricep Pushdown',
        category: 'Arms',
        sets: 3,
        repsOrTime: '12-15',
        targetKg: 25,
        restSeconds: 60,
      },
    ],
  },
  {
    id: 'plan-pull-day',
    name: 'Pull Day — Back & Biceps',
    date: getRelativeIsoDate(2),
    description: 'Vertical and horizontal pulling for width and thickness.',
    createdAt: getRelativeIsoDate(-4),
    exercises: [
      {
        id: 'pe-5',
        exerciseId: 'deadlift',
        exerciseName: 'Deadlift',
        category: 'Back',
        sets: 3,
        repsOrTime: '5',
        targetKg: 120,
        restSeconds: 180,
      },
      {
        id: 'pe-6',
        exerciseId: 'pull-ups',
        exerciseName: 'Pull-Ups',
        category: 'Back',
        sets: 3,
        repsOrTime: '6-10',
        restSeconds: 90,
      },
      {
        id: 'pe-7',
        exerciseId: 'bent-over-row',
        exerciseName: 'Bent-Over Row',
        category: 'Back',
        sets: 3,
        repsOrTime: '8-10',
        targetKg: 70,
        restSeconds: 90,
      },
      {
        id: 'pe-8',
        exerciseId: 'barbell-bicep-curl',
        exerciseName: 'Barbell Bicep Curl',
        category: 'Arms',
        sets: 3,
        repsOrTime: '10-12',
        targetKg: 30,
        restSeconds: 60,
      },
    ],
  },
  {
    id: 'plan-lower-power',
    name: 'Lower Body Power',
    date: getRelativeIsoDate(4),
    description: 'Squats, posterior-chain hinges, and explosive conditioning.',
    createdAt: getRelativeIsoDate(-3),
    exercises: [
      {
        id: 'pe-9',
        exerciseId: 'barbell-back-squat',
        exerciseName: 'Barbell Back Squat',
        category: 'Legs',
        sets: 4,
        repsOrTime: '6-8',
        targetKg: 100,
        restSeconds: 150,
      },
      {
        id: 'pe-10',
        exerciseId: 'romanian-deadlift',
        exerciseName: 'Romanian Deadlift',
        category: 'Legs',
        sets: 3,
        repsOrTime: '8-10',
        targetKg: 85,
        restSeconds: 120,
      },
      {
        id: 'pe-11',
        exerciseId: 'standing-calf-raise',
        exerciseName: 'Standing Calf Raise',
        category: 'Legs',
        sets: 4,
        repsOrTime: '15',
        restSeconds: 45,
      },
    ],
  },
];

export const INITIAL_DEMO_HISTORY: WorkoutSessionRecord[] = [
  {
    id: 'hist-1',
    planId: 'plan-push-day',
    name: 'Push Day — Strength',
    date: getRelativeIsoDate(-1),
    durationSeconds: 2880,
    estimatedCalories: 382,
    exercises: [
      {
        exerciseId: 'barbell-bench-press',
        exerciseName: 'Barbell Bench Press',
        category: 'Chest',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 80, completed: true },
          { setNumber: 2, reps: 8, weightKg: 82.5, completed: true },
          { setNumber: 3, reps: 6, weightKg: 85, completed: true },
        ],
      },
      {
        exerciseId: 'arnold-press',
        exerciseName: 'Arnold Press',
        category: 'Shoulders',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 20, completed: true },
          { setNumber: 2, reps: 10, weightKg: 20, completed: true },
          { setNumber: 3, reps: 9, weightKg: 22, completed: true },
        ],
      },
    ],
  },
  {
    id: 'hist-2',
    planId: 'plan-pull-day',
    name: 'Pull Day — Back & Biceps',
    date: getRelativeIsoDate(-3),
    durationSeconds: 3120,
    estimatedCalories: 415,
    exercises: [
      {
        exerciseId: 'deadlift',
        exerciseName: 'Deadlift',
        category: 'Back',
        sets: [
          { setNumber: 1, reps: 5, weightKg: 115, completed: true },
          { setNumber: 2, reps: 5, weightKg: 120, completed: true },
          { setNumber: 3, reps: 5, weightKg: 125, completed: true },
        ],
      },
      {
        exerciseId: 'bent-over-row',
        exerciseName: 'Bent-Over Row',
        category: 'Back',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 65, completed: true },
          { setNumber: 2, reps: 10, weightKg: 70, completed: true },
          { setNumber: 3, reps: 8, weightKg: 70, completed: true },
        ],
      },
    ],
  },
  {
    id: 'hist-3',
    planId: 'plan-lower-power',
    name: 'Lower Body Power',
    date: getRelativeIsoDate(-6),
    durationSeconds: 3420,
    estimatedCalories: 454,
    exercises: [
      {
        exerciseId: 'barbell-back-squat',
        exerciseName: 'Barbell Back Squat',
        category: 'Legs',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 95, completed: true },
          { setNumber: 2, reps: 8, weightKg: 100, completed: true },
          { setNumber: 3, reps: 6, weightKg: 105, completed: true },
        ],
      },
      {
        exerciseId: 'romanian-deadlift',
        exerciseName: 'Romanian Deadlift',
        category: 'Legs',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 80, completed: true },
          { setNumber: 2, reps: 10, weightKg: 85, completed: true },
        ],
      },
    ],
  },
  {
    id: 'hist-4',
    name: 'Upper Hypertrophy & Core',
    date: getRelativeIsoDate(-10),
    durationSeconds: 2640,
    estimatedCalories: 350,
    exercises: [
      {
        exerciseId: 'barbell-bench-press',
        exerciseName: 'Barbell Bench Press',
        category: 'Chest',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 77.5, completed: true },
          { setNumber: 2, reps: 8, weightKg: 80, completed: true },
          { setNumber: 3, reps: 7, weightKg: 80, completed: true },
        ],
      },
      {
        exerciseId: 'arnold-press',
        exerciseName: 'Arnold Press',
        category: 'Shoulders',
        sets: [
          { setNumber: 1, reps: 12, weightKg: 18, completed: true },
          { setNumber: 2, reps: 10, weightKg: 20, completed: true },
        ],
      },
    ],
  },
  {
    id: 'hist-5',
    name: 'Full Body Conditioning',
    date: getRelativeIsoDate(-15),
    durationSeconds: 2220,
    estimatedCalories: 310,
    exercises: [
      {
        exerciseId: 'kettlebell-swing',
        exerciseName: 'Kettlebell Swing',
        category: 'Full Body',
        sets: [
          { setNumber: 1, reps: 15, weightKg: 24, completed: true },
          { setNumber: 2, reps: 15, weightKg: 24, completed: true },
          { setNumber: 3, reps: 15, weightKg: 24, completed: true },
        ],
      },
      {
        exerciseId: 'thruster',
        exerciseName: 'Thruster',
        category: 'Full Body',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 40, completed: true },
          { setNumber: 2, reps: 10, weightKg: 40, completed: true },
        ],
      },
    ],
  },
  {
    id: 'hist-6',
    name: 'Strength Foundation',
    date: getRelativeIsoDate(-22),
    durationSeconds: 2940,
    estimatedCalories: 390,
    exercises: [
      {
        exerciseId: 'barbell-back-squat',
        exerciseName: 'Barbell Back Squat',
        category: 'Legs',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 90, completed: true },
          { setNumber: 2, reps: 8, weightKg: 95, completed: true },
        ],
      },
      {
        exerciseId: 'deadlift',
        exerciseName: 'Deadlift',
        category: 'Back',
        sets: [
          { setNumber: 1, reps: 5, weightKg: 110, completed: true },
          { setNumber: 2, reps: 5, weightKg: 115, completed: true },
        ],
      },
    ],
  },
];

export const LANDING_WEEKLY_PREVIEW_DATA = [
  { week: 'W1', minutes: 42 },
  { week: 'W2', minutes: 55 },
  { week: 'W3', minutes: 38 },
  { week: 'W4', minutes: 61 },
  { week: 'W5', minutes: 74 },
  { week: 'W6', minutes: 68 },
];

export const FITNESS_GOALS = [
  'Build Muscle & Strength',
  'Fat Loss & Conditioning',
  'Athletic Performance',
  'General Fitness & Consistency',
  'Mobility & Endurance',
];

export const WORKOUT_TYPES = [
  'Strength Training',
  'Hypertrophy / Bodybuilding',
  'HIIT & Conditioning',
  'Calisthenics & Bodyweight',
  'Endurance & Cardio',
];
