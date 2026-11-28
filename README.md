# FITTRACK — Personal Fitness & Workout Management Platform

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-FF6B25?style=for-the-badge&logo=vercel&logoColor=white)](https://fittrack-omega-lake.vercel.app/)
[![React](https://img.shields.io/badge/React-18-101522?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-101522?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-101522?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Postgres-101522?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com/)

**FITTRACK** is a full-stack athletic performance, workout planning, and analytics web platform built with **React, TypeScript, Tailwind CSS, Recharts, and Supabase**.

🔗 **Live Production App:** https://fittrack-omega-lake.vercel.app/  
🔗 **Repository:** https://github.com/GJR19/fittrack

---

## Key Highlights

- **Service-Layer Architecture:** Authentication (`src/services/authService.ts`) and workout persistence (`src/services/workoutService.ts`) are cleanly decoupled from UI components via React context hooks (`useAuth`, `useFitTrackData`), allowing seamless backend evolution without rewriting views.
- **Row-Level Security (RLS) in PostgreSQL:** Every user's profile, workout plans, and completed workout logs are protected at the database layer using `auth.uid()` RLS policies and an automated `handle_new_user()` signup trigger (`supabase/schema.sql`).
- **End-to-End Auth & Recovery Flows:** Email/password registration with athlete biometrics, duplicate-account detection (including Supabase's empty-`identities` confirmation flow), Forgot Password email recovery (`/reset-password`), and authenticated in-profile password updates.
- **Real-Time Workout Execution Engine:** Live `MM:SS` workout timer with pause/resume, set completion progress tracking, and an automatic per-exercise countdown **Break Timer** that starts after each completed set and auto-dismisses when rest time expires.
- **Dynamic Analytics Computed from Real Logs:** All dashboard KPIs, 8-week consistency, consecutive-week streaks, and Recharts visualizations are computed dynamically from persisted `workout_sessions` rows and user body weight.
- **Performance & Motion Polish:** Custom `IntersectionObserver` scroll-reveal system (`Reveal.tsx`) with staggered entrance delays, route transitions, and full `prefers-reduced-motion` accessibility support.

---

## Core Features

### 1. Editorial Landing Experience (`/`)
- High-contrast athletic design system (`#0C1018` / `#101522` dark navy, `#F4F2ED` editorial contrast section, `#FF6B25` / `#EF2929` fire accents, `Montserrat`, `Inter`, and `JetBrains Mono`).
- Full-bleed hero with platform capabilities strip (`37 Exercises`, `8 Muscle Categories`, `7 Equipment Types`).
- Asymmetric 6-category training grid linking directly into filtered library views.
- Interactive Recharts analytics preview, 3-step planner breakdown, and consistency highlights.

### 2. Authentication, Biometrics & Account Security (`/login`, `/register`, `/reset-password`)
- **Extended Registration:** Collects `Full Name`, `Email`, `Age`, `Height (cm)`, `Weight (kg)`, `Fitness Goal`, and `Preferred Workout Type` at signup, persisting metadata into `public.profiles` both via PostgreSQL trigger and post-login sync.
- **Duplicate Email Guard:** Handles both explicit Postgres/GoTrue errors and Supabase's email-confirmation empty-`identities` response to surface clear feedback (`"Account already exists with this email. Please sign in instead."`).
- **Password Recovery:** Built-in **Forgot Password** flow on `/login` sending recovery links via **Resend Custom SMTP** (`noreply@send.bmsit.co.in`) to `/reset-password`, plus in-app **Reset Password** inside `/profile`.

### 3. Curated Exercise Library (`/exercises`, `/exercises/:id`)
- **37 distinct movements** across **8 muscle categories** (`Chest`, `Back`, `Shoulders`, `Arms`, `Legs`, `Core`, `Cardio`, `Full Body`) and **7 equipment types** (`Barbell`, `Dumbbells`, `Bodyweight`, `Machine`, `Kettlebell`, `Pull-up Bar`, `Jump Rope`).
- Real-time keyword search + category, difficulty, and equipment filtering.
- Detailed movement view displaying target/secondary muscles, equipment, recommended sets & reps, step-by-step instructions, and a **`USE IN A PLAN`** deep-link shortcut.

### 4. Workout Planner (`/plans`, `/plans/new`, `/plans/:id/edit`)
- Create, edit, and delete workout routines synced to Supabase `workout_plans`.
- **Smart Validation:** Prevents adding duplicate exercises to the same plan (dynamically filters the dropdown) and enforces today-or-future scheduling (`min={today}`).
- Per-exercise configuration for `Sets`, `Reps / Time`, `Target Weight (kg)`, and `Rest Time (sec)`.

### 5. Live Workout Tracker (`/track`)
- Pre-session overview (`START YOUR ENGINE`) showing target sets and exercises.
- Live `MM:SS` duration counter with **Pause / Resume**, **Finish Workout**, and **Discard** (confirmation modal).
- **Automatic Break Countdown:** Checking off any set (`S1`, `S2`, etc.) starts a compact countdown badge beside the main timer using that exercise's configured rest seconds, pausing with the workout and disappearing automatically when time runs out.
- Post-workout summary modal calculating MET-based estimated calories from session duration, completed sets, and profile weight.

### 6. Workout History & Analytics (`/history`, `/analytics`)
- **The Record (`/history`):** Searchable, date-range-filterable workout table with modals to inspect full set-by-set logs, edit session details (with calorie recalculation), or delete records.
- **Your Numbers (`/analytics`):** Dynamically computes Total Workouts, Total Time, Estimated Calories, Weekly Average, 8-Week Consistency %, Consecutive-Week Streak, Weekly Workout Activity, Monthly Training Minutes, Duration Trend (last 12 sessions), Max-Weight Progression per exercise, and Most Logged Exercises.

### 7. Profile & Settings (`/profile`)
- Update personal biometrics (`Age`, `Height`, `Weight` used in calorie estimates), `Fitness Goal`, and `Preferred Workout Type`.
- Dedicated **Security / Reset Password** card and session sign-out.

---

## Architecture & Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 18, TypeScript 5.7, Vite 6 |
| **Routing** | React Router v7 (`BrowserRouter` + Vercel SPA rewrites) |
| **Styling & Motion** | Tailwind CSS v3.4, custom CSS keyframes, `IntersectionObserver` (`Reveal`) |
| **Data Visualization** | Recharts (`BarChart`, `AreaChart`, `LineChart`, responsive containers) |
| **Icons & Typography** | Lucide React, Google Fonts (`Montserrat`, `Inter`, `JetBrains Mono`) |
| **Backend & Auth** | Supabase Auth, PostgreSQL with Row-Level Security (RLS) |
| **Transactional Email** | Resend Custom SMTP (`smtp.resend.com` with verified subdomain DKIM/SPF) |
| **Deployment** | Vercel (auto-deployed from `main` with `vercel.json` rewrites) |

---

## Database Schema & Security

Defined in [`supabase/schema.sql`](supabase/schema.sql):

- **`public.profiles`** — Stores athlete profile & biometrics linked `1:1` to `auth.users(id)` (`ON DELETE CASCADE`). Auto-populated on signup via `handle_new_user()` (`SECURITY DEFINER`).
- **`public.workout_plans`** — Stores user routines (`name`, `date`, `description`, `exercises jsonb`), indexed on `(user_id, date desc)`.
- **`public.workout_sessions`** — Stores completed training logs (`plan_id`, `name`, `date`, `duration_seconds`, `estimated_calories`, `exercises jsonb`), indexed on `(user_id, date desc)`.

All three tables enforce **Row-Level Security (RLS)** so authenticated users can only query, insert, update, or delete rows where `auth.uid()` matches their user ID.

---

## Project Structure

```text
FITTRACK/
├── supabase/
│   └── schema.sql                 # PostgreSQL tables, grants, triggers & RLS policies
├── src/
│   ├── components/
│   │   ├── analytics/             # Recharts visualizations (Weekly, Monthly, Duration, Max Weight)
│   │   ├── common/                # Logo, SectionLabel, StatCard, DifficultyBadge, ConfirmModal, Reveal
│   │   ├── dashboard/             # TodaysWorkoutCard, WeeklyActivityChart, RecentActivityList
│   │   ├── exercises/             # ExerciseCard, ExerciseFilters
│   │   ├── landing/               # Hero, Categories, PlannerIntro, AnalyticsPreview, Consistency, FinalCta
│   │   ├── layout/                # PublicNavbar, Sidebar, AppLayout, Footer
│   │   └── workouts/              # PlanCard, PlanExerciseRow, WorkoutSummaryModal, History modals
│   ├── data/
│   │   ├── demoData.ts            # Goal/workout option lists & landing chart preview sample
│   │   ├── exercises.ts           # 37 curated exercises with muscles, instructions & images
│   │   └── navigation.ts          # Centralized public, sidebar & footer navigation configs
│   ├── hooks/
│   │   ├── useAuth.tsx            # Supabase Auth session listener & profile context
│   │   └── useFitTrackData.tsx    # Reactive plans & workout history state synced with Supabase
│   ├── lib/
│   │   └── supabaseClient.ts      # Typed Supabase client initialization
│   ├── pages/                     # Landing, Login, Register, ResetPassword, Dashboard, Exercises, Plans, Track, History, Analytics, Profile
│   ├── services/
│   │   ├── authService.ts         # Isolated auth, recovery & profile persistence logic
│   │   └── workoutService.ts      # Isolated CRUD queries for plans & workout sessions
│   ├── styles/
│   │   └── index.css              # Design tokens, custom utilities & page-enter animations
│   ├── types/
│   │   └── index.ts               # Core TypeScript domain models
│   ├── utils/
│   │   └── formatters.ts          # Timer formatting, date helpers & MET calorie estimation
│   ├── App.tsx                    # Route configuration & ProtectedRoute guard
│   └── main.tsx                   # Application entrypoint
├── .env.example                   # Required Supabase environment variable template
├── vercel.json                    # SPA fallback rewrites for client-side routes
└── package.json
```

---

## Local Development Setup

### Prerequisites
- Node.js `v18+` (developed on `v24.14.1`) & `npm`
- A Supabase project

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/GJR19/fittrack.git
   cd fittrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your Supabase project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   ```

4. **Initialize Supabase Database**
   - Open **Supabase Dashboard → SQL Editor** and run the full contents of [`supabase/schema.sql`](supabase/schema.sql).
   - Under **Authentication → URL Configuration**, add `http://localhost:5173/**` (and your production domain) to **Redirect URLs**.

5. **Run the development server**
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173** in your browser.

6. **Production build check**
   ```bash
   npm run build
   ```

---

## Author

Built by **[Gururaj Reddy](https://github.com/GJR19)**.
