import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { WorkoutSessionRecord } from '../../types';

interface WeeklyActivityChartProps {
  history: WorkoutSessionRecord[];
}

export const WeeklyActivityChart: React.FC<WeeklyActivityChartProps> = ({
  history,
}) => {
  const chartData = useMemo(() => {
    const days: { day: string; iso: string; workouts: number }[] = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const dayNum = String(d.getDate()).padStart(2, '0');
      const iso = `${y}-${m}-${dayNum}`;
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      const count = history.filter((h) => h.date === iso).length;
      days.push({ day: label, iso, workouts: count });
    }
    return days;
  }, [history]);

  const maxCount = Math.max(4, ...chartData.map((d) => d.workouts));

  return (
    <div className="card-surface p-6">
      <div className="flex items-center justify-between mb-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
          WEEKLY ACTIVITY
        </span>
        <span className="font-mono text-[11px] text-[#6E7891]">last 7 days</span>
      </div>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 6, right: 10, left: -24, bottom: 0 }}
          >
            <defs>
              <linearGradient id="weeklyBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF8A24" />
                <stop offset="100%" stopColor="#EF2929" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1E2434" vertical={false} />
            <XAxis
              dataKey="day"
              stroke="#6E7891"
              tick={{ fill: '#6E7891', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={{ stroke: '#252B3B' }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              domain={[0, maxCount]}
              stroke="#6E7891"
              tick={{ fill: '#6E7891', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255, 107, 37, 0.08)' }}
              contentStyle={{
                backgroundColor: '#0C1018',
                border: '1px solid #252B3B',
                borderRadius: '4px',
                fontFamily: 'JetBrains Mono',
                fontSize: '11px',
                color: '#FFFFFF',
              }}
              formatter={(value: number) => [
                `${value} workout${value === 1 ? '' : 's'}`,
                'Sessions',
              ]}
            />
            <Bar
              dataKey="workouts"
              fill="url(#weeklyBarGrad)"
              radius={[2, 2, 0, 0]}
              maxBarSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
