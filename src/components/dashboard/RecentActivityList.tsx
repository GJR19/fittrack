import React from 'react';
import { Link } from 'react-router-dom';
import { WorkoutSessionRecord } from '../../types';
import { formatDisplayDate, formatDurationShort } from '../../utils/formatters';

interface RecentActivityListProps {
  history: WorkoutSessionRecord[];
}

export const RecentActivityList: React.FC<RecentActivityListProps> = ({
  history,
}) => {
  const recent = history.slice(0, 4);

  return (
    <div className="card-surface p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
          RECENT ACTIVITY
        </span>
        <Link
          to="/history"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8A24] hover:text-white transition-colors"
        >
          VIEW ALL
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="text-sm text-[#6E7891] py-6 text-center">
          No completed workouts yet. Start a session to see it recorded here.
        </p>
      ) : (
        <div className="divide-y divide-[#252B3B]">
          {recent.map((item) => (
            <div
              key={item.id}
              className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="font-display font-bold uppercase text-sm text-white truncate">
                  {item.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E7891] mt-1">
                  {formatDisplayDate(item.date)} ·{' '}
                  {formatDurationShort(item.durationSeconds)} ·{' '}
                  {item.exercises.length} EXERCISES · ~{item.estimatedCalories} KCAL
                </p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-mono text-[10px] uppercase tracking-[0.12em]">
                COMPLETED
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
