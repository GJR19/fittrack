import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WorkoutSessionRecord } from '../../types';

interface AnalyticsChartsProps {
  history: WorkoutSessionRecord[];
}

const TOOLTIP_STYLE = {
  backgroundColor: '#0C1018',
  border: '1px solid #252B3B',
  borderRadius: '4px',
  fontFamily: 'JetBrains Mono',
  fontSize: '11px',
  color: '#FFFFFF',
};

function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ history }) => {
  // 1. Weekly Workout Activity (last 8 weeks)
  const weeklyData = useMemo(() => {
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7; // Monday = 0
    const currentMonday = new Date(now);
    currentMonday.setDate(now.getDate() - dayOfWeek);
    currentMonday.setHours(0, 0, 0, 0);

    const weeks: { label: string; range: string; workouts: number }[] = [];
    for (let i = 7; i >= 0; i--) {
      const start = new Date(currentMonday);
      start.setDate(currentMonday.getDate() - i * 7);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);

      const count = history.filter((h) => {
        const dt = parseIsoLocal(h.date);
        return dt >= start && dt <= end;
      }).length;

      const displayEnd = i === 0 ? now : end;
      const label = displayEnd.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      });
      const startLabel = start.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      });
      weeks.push({ label, range: `${startLabel} – ${label}`, workouts: count });
    }
    return weeks;
  }, [history]);

  // 2. Monthly Activity — Training Minutes (last 6 months)
  const monthlyData = useMemo(() => {
    const now = new Date();
    const months: { label: string; minutes: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = d.getFullYear();
      const month = d.getMonth();

      const totalMinutes = Math.round(
        history
          .filter((h) => {
            const dt = parseIsoLocal(h.date);
            return dt.getFullYear() === year && dt.getMonth() === month;
          })
          .reduce((sum, h) => sum + h.durationSeconds, 0) / 60
      );

      months.push({
        label: d.toLocaleDateString('en-US', { month: 'short' }),
        minutes: totalMinutes,
      });
    }
    return months;
  }, [history]);

  // 3. Duration Trend — Last 12 Workouts (chronological)
  const durationData = useMemo(() => {
    return [...history]
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-12)
      .map((h) => ({
        date: parseIsoLocal(h.date).toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
        }),
        minutes: Math.round(h.durationSeconds / 60),
      }));
  }, [history]);

  // 4. Exercise Performance — Max Weight (kg)
  const weightedExerciseNames = useMemo(() => {
    const names = new Set<string>();
    history.forEach((h) => {
      h.exercises.forEach((ex) => {
        if (ex.sets.some((s) => s.weightKg > 0)) {
          names.add(ex.exerciseName);
        }
      });
    });
    return Array.from(names);
  }, [history]);

  const [selectedExercise, setSelectedExercise] = useState<string>('');
  const activeExercise =
    selectedExercise && weightedExerciseNames.includes(selectedExercise)
      ? selectedExercise
      : weightedExerciseNames[0] ?? '';

  const performanceData = useMemo(() => {
    if (!activeExercise) return [];
    return [...history]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((h) => {
        const match = h.exercises.find((e) => e.exerciseName === activeExercise);
        if (!match) return null;
        const maxKg = Math.max(...match.sets.map((s) => s.weightKg || 0));
        if (maxKg <= 0) return null;
        return {
          date: parseIsoLocal(h.date).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
          }),
          maxKg,
        };
      })
      .filter((x): x is { date: string; maxKg: number } => x !== null);
  }, [history, activeExercise]);

  const maxWeekly = Math.max(4, ...weeklyData.map((w) => w.workouts));

  return (
    <div className="space-y-5">
      {/* Row 1: Weekly & Monthly */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card-surface p-6">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24] mb-5">
            WEEKLY WORKOUT ACTIVITY
          </h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyData}
                margin={{ top: 6, right: 10, left: -24, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="analyticsBar1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF8A24" />
                    <stop offset="100%" stopColor="#EF2929" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1E2434" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="#6E7891"
                  tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#252B3B' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  domain={[0, maxWeekly]}
                  stroke="#6E7891"
                  tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 107, 37, 0.08)' }}
                  contentStyle={TOOLTIP_STYLE}
                  labelFormatter={(_label, payload) =>
                    (payload?.[0]?.payload as { range?: string } | undefined)
                      ?.range || String(_label)
                  }
                  formatter={(v: number) => [
                    `${v} workout${v === 1 ? '' : 's'}`,
                    'Sessions',
                  ]}
                />
                <Bar
                  dataKey="workouts"
                  fill="url(#analyticsBar1)"
                  radius={[2, 2, 0, 0]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24] mb-5">
            MONTHLY ACTIVITY — TRAINING MINUTES
          </h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 6, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="analyticsBar2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6B25" />
                    <stop offset="100%" stopColor="#B91C1C" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#1E2434" vertical={false} />
                <XAxis
                  dataKey="label"
                  stroke="#6E7891"
                  tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#252B3B' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  stroke="#6E7891"
                  tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 107, 37, 0.08)' }}
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(v: number) => [`${v} minutes`, 'Duration']}
                />
                <Bar
                  dataKey="minutes"
                  fill="url(#analyticsBar2)"
                  radius={[2, 2, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: Duration Trend & Exercise Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card-surface p-6">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24] mb-5">
            DURATION TREND — LAST 12 WORKOUTS
          </h3>
          {durationData.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7891]">
              COMPLETE WORKOUTS TO UNLOCK DURATION TRENDS
            </div>
          ) : (
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={durationData}
                  margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="durationGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF6B25" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#FF6B25" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1E2434" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#6E7891"
                    tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#252B3B' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    stroke="#6E7891"
                    tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(v: number) => [`${v} min`, 'Duration']}
                  />
                  <Area
                    type="monotone"
                    dataKey="minutes"
                    stroke="#FF8A24"
                    strokeWidth={2}
                    dot={{ r: 3.5, fill: '#0C1018', stroke: '#FF8A24', strokeWidth: 2 }}
                    fill="url(#durationGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card-surface p-6">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
              EXERCISE PERFORMANCE — MAX WEIGHT (KG)
            </h3>
            {weightedExerciseNames.length > 0 && (
              <select
                value={activeExercise}
                onChange={(e) => setSelectedExercise(e.target.value)}
                className="bg-[#0C1018] border border-[#252B3B] rounded-[4px] px-2.5 py-1 font-mono text-[10px] text-white focus:outline-none focus:border-[#FF6B25]"
                aria-label="Select exercise for max weight chart"
              >
                {weightedExerciseNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {performanceData.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7891]">
              LOG WEIGHTED SETS TO UNLOCK PERFORMANCE LINES
            </div>
          ) : (
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={performanceData}
                  margin={{ top: 10, right: 12, left: -20, bottom: 0 }}
                >
                  <CartesianGrid stroke="#1E2434" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#6E7891"
                    tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#252B3B' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    stroke="#6E7891"
                    tick={{ fill: '#6E7891', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(v: number) => [`${v} kg`, 'Max Weight']}
                  />
                  <Line
                    type="monotone"
                    dataKey="maxKg"
                    stroke="#EF2929"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#0C1018', stroke: '#FF8A24', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
