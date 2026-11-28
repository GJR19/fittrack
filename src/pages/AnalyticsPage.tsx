import React, { useMemo } from 'react';
import { Activity, Clock, Flame } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { Reveal } from '../components/common/Reveal';
import { StatCard } from '../components/common/StatCard';
import { AnalyticsCharts } from '../components/analytics/AnalyticsCharts';
import { useFitTrackData } from '../hooks/useFitTrackData';

function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export const AnalyticsPage: React.FC = () => {
  const { history } = useFitTrackData();

  const metrics = useMemo(() => {
    const totalWorkouts = history.length;
    const totalMinutes = Math.round(
      history.reduce((s, h) => s + h.durationSeconds, 0) / 60
    );
    const totalCalories = history.reduce((s, h) => s + h.estimatedCalories, 0);

    // Compute last 8 weeks consistency & consecutive streak
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7;
    const currentMonday = new Date(now);
    currentMonday.setDate(now.getDate() - dayOfWeek);
    currentMonday.setHours(0, 0, 0, 0);

    const activeWeeks: boolean[] = [];
    for (let i = 0; i < 8; i++) {
      const start = new Date(currentMonday);
      start.setDate(currentMonday.getDate() - i * 7);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);

      const hasSession = history.some((h) => {
        const dt = parseIsoLocal(h.date);
        return dt >= start && dt <= end;
      });
      activeWeeks.push(hasSession);
    }

    const activeWeekCount = activeWeeks.filter(Boolean).length;
    const consistencyPct = Math.round((activeWeekCount / 8) * 100);
    const avgPerWeek = Number((totalWorkouts / 8).toFixed(1));

    let streak = 0;
    for (const has of activeWeeks) {
      if (has) streak += 1;
      else break;
    }

    // Most logged exercises
    const counts = new Map<string, number>();
    history.forEach((h) => {
      h.exercises.forEach((ex) => {
        counts.set(ex.exerciseName, (counts.get(ex.exerciseName) ?? 0) + 1);
      });
    });

    const rankedExercises = Array.from(counts.entries())
      .map(([name, sessions]) => ({ name, sessions }))
      .sort((a, b) => b.sessions - a.sessions);

    return {
      totalWorkouts,
      totalMinutes,
      totalCalories,
      avgPerWeek,
      consistencyPct,
      streak,
      rankedExercises,
    };
  }, [history]);

  const topExercise = metrics.rankedExercises[0];

  return (
    <div className="space-y-6">
      <div>
        <SectionLabel text="PROGRESS ANALYTICS" />
        <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
          YOUR <span className="text-gradient-fire">NUMBERS</span>
        </h1>
        <p className="text-sm text-[#A5AEC0] mt-2">
          Every figure below is computed from your own workout records — nothing is
          hardcoded.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Reveal delay={0}>
          <StatCard
            label="TOTAL WORKOUTS"
            value={metrics.totalWorkouts}
            icon={<Activity className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={60}>
          <StatCard
            label="TOTAL TIME"
            value={metrics.totalMinutes}
            unit="min"
            icon={<Clock className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={120}>
          <StatCard
            label="EST. CALORIES"
            value={metrics.totalCalories}
            unit="kcal"
            subtext="Estimate, not a measurement"
            icon={<Flame className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={180}>
          <StatCard
            label="AVG / WEEK"
            value={metrics.avgPerWeek}
            unit="/wk"
            icon={<Activity className="w-4 h-4" />}
          />
        </Reveal>
      </div>

      {/* Consistency & Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Reveal delay={60}>
          <div className="card-surface p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
              WORKOUT CONSISTENCY
            </span>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="font-display font-extrabold text-3xl text-white">
                {metrics.consistencyPct}%
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E7891]">
                OF THE LAST 8 WEEKS WITH ≥1 WORKOUT
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#252B3B] mt-5 overflow-hidden">
              <div
                className="h-full bg-gradient-fire transition-all duration-300"
                style={{ width: `${metrics.consistencyPct}%` }}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={130}>
          <div className="card-surface p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
              CURRENT STREAK
            </span>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="font-display font-extrabold text-3xl text-white">
                {metrics.streak}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E7891]">
                CONSECUTIVE WEEKS TRAINED
              </span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E7891] mt-4">
              {topExercise
                ? `MOST LOGGED: ${topExercise.name.toUpperCase()} (${topExercise.sessions} SESSIONS)`
                : 'NO EXERCISES LOGGED YET'}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Charts */}
      <Reveal delay={100}>
        <AnalyticsCharts history={history} />
      </Reveal>

      {/* Most Logged Exercises */}
      <Reveal delay={100}>
        <div className="card-surface p-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
            MOST LOGGED EXERCISES
          </span>

          {metrics.rankedExercises.length === 0 ? (
            <p className="text-sm text-[#6E7891] mt-4">
              Complete sessions to populate your most logged movements.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#252B3B]">
              {metrics.rankedExercises.slice(0, 6).map((item, idx) => (
                <div
                  key={item.name}
                  className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold text-[#EF2929]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display font-extrabold uppercase text-sm text-white">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#A5AEC0]">
                    {item.sessions} {item.sessions === 1 ? 'session' : 'sessions'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
};
