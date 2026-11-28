# FITTRACK — Personal Fitness & Workout Management Platform

A modern athletic performance and workout tracking web application built with React, TypeScript, Tailwind CSS, Recharts, and Supabase.

## Features

- **Editorial Landing Page**: Hero overview, 6 training categories, 3-step workout planner preview, analytics preview, consistency highlights, and responsive footer.
- **Authentication & Profile**: Email/password sign-up and sign-in backed by Supabase Auth, plus personal biometrics (age, height, weight for calorie estimates, fitness goal, preferred workout type).
- **Exercise Library (37 Movements)**: Searchable and filterable by muscle category, difficulty, and equipment, with full instructions and muscle breakdowns.
- **Workout Planner**: Create, edit, and delete workout plans with duplicate-exercise prevention, today/future date validation, sets, reps/time, target weights, and custom rest durations.
- **Live Workout Tracker**: Real-time `MM:SS` timer, pause/resume, automatic per-set break countdown timer, live progress bar, and session completion summary.
- **Workout History & Analytics**: Searchable/date-filterable training log with view, edit, and delete actions, plus dynamic Recharts analytics (weekly activity, monthly training minutes, duration trend, max-weight progression, consistency, and streaks).

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   ```
3. Run `supabase/schema.sql` in your Supabase SQL Editor to create tables, grants, triggers, and Row-Level Security policies.
4. Start the development server:
   ```bash
   npm run dev
   ```
