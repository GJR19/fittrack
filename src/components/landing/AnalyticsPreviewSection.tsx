import React from 'react';
import { BarChart2, CheckCircle2 } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SectionLabel } from '../common/SectionLabel';
import { Reveal } from '../common/Reveal';
import { LANDING_WEEKLY_PREVIEW_DATA } from '../../data/demoData';

const BULLETS = [
  'Weekly & monthly activity charts',
  'Workout duration trends',
  'Max-weight history per exercise',
  'Consistency streaks and weekly averages',
];

export const AnalyticsPreviewSection: React.FC = () => {
  return (
    <section
      id="progress"
      className="bg-[#0C1018] py-24 border-t border-[#252B3B]/60"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <Reveal variant="left" className="lg:col-span-5">
            <SectionLabel text="ANALYTICS" />
            <h2 className="font-editorial font-black uppercase text-4xl sm:text-5xl text-white">
              TRACK YOUR
              <br />
              <span className="text-gradient-fire">PROGRESS</span>
            </h2>
            <p className="text-[#A5AEC0] text-[15px] leading-relaxed mt-5">
              Weekly frequency, monthly workload, duration trends and per-exercise
              performance — every chart is computed from your own workout records.
            </p>

            <ul className="mt-7 space-y-3">
              {BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-[#D1D6E2]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B25] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right Chart Card */}
          <Reveal variant="scale" delay={120} className="lg:col-span-7">
            <div className="bg-[#0D121D] border border-[#252B3B] rounded-[2px] p-6">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF8A24]">
                  WEEKLY TRAINING MINUTES
                </span>
                <BarChart2 className="w-4 h-4 text-[#FF6B25]" />
              </div>

              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={LANDING_WEEKLY_PREVIEW_DATA}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="landingAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EF2929" stopOpacity={0.55} />
                        <stop offset="95%" stopColor="#FF6B25" stopOpacity={0.04} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="#252B3B"
                      strokeDasharray="0"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="week"
                      stroke="#6E7891"
                      tick={{ fill: '#6E7891', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#252B3B' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 80]}
                      ticks={[0, 20, 40, 60, 80]}
                      stroke="#6E7891"
                      tick={{ fill: '#6E7891', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0C1018',
                        border: '1px solid #252B3B',
                        borderRadius: '4px',
                        fontFamily: 'JetBrains Mono',
                        fontSize: '12px',
                        color: '#FFFFFF',
                      }}
                      formatter={(val: number) => [`${val} min`, 'Training']}
                    />
                    <Area
                      type="monotone"
                      dataKey="minutes"
                      stroke="#FF8A24"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#landingAreaGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5D667E] mt-5">
                SAMPLE DATA — YOUR DASHBOARD SHOWS YOUR REAL NUMBERS AFTER YOUR FIRST WORKOUT
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
