import React from 'react';
import { CheckCircle2, Clock, Flame, Layers } from 'lucide-react';
import { WorkoutSessionRecord } from '../../types';
import { formatTimer } from '../../utils/formatters';

interface WorkoutSummaryModalProps {
  session: WorkoutSessionRecord | null;
  onViewHistory: () => void;
  onDone: () => void;
}

export const WorkoutSummaryModal: React.FC<WorkoutSummaryModalProps> = ({
  session,
  onViewHistory,
  onDone,
}) => {
  if (!session) return null;

  const completedSets = session.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="card-surface w-full max-w-md p-6 border-[#323A4F] shadow-2xl">
        <div className="flex items-center gap-3 text-emerald-400">
          <CheckCircle2 className="w-6 h-6" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
            SESSION SAVED
          </span>
        </div>

        <h2 className="font-editorial font-black uppercase text-2xl text-white mt-3">
          {session.name}
        </h2>
        <p className="text-xs text-[#A5AEC0] mt-1">
          Logged to your workout history and reflected in analytics.
        </p>

        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-[#0C1018] border border-[#252B3B] p-3 text-center">
            <Clock className="w-4 h-4 text-[#FF6B25] mx-auto" />
            <p className="font-mono font-bold text-base text-white mt-1.5">
              {formatTimer(session.durationSeconds)}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E7891]">
              DURATION
            </p>
          </div>
          <div className="bg-[#0C1018] border border-[#252B3B] p-3 text-center">
            <Layers className="w-4 h-4 text-[#FF6B25] mx-auto" />
            <p className="font-mono font-bold text-base text-white mt-1.5">
              {completedSets}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E7891]">
              SETS DONE
            </p>
          </div>
          <div className="bg-[#0C1018] border border-[#252B3B] p-3 text-center">
            <Flame className="w-4 h-4 text-[#FF6B25] mx-auto" />
            <p className="font-mono font-bold text-base text-white mt-1.5">
              ~{session.estimatedCalories}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E7891]">
              EST. KCAL
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
          <button
            type="button"
            onClick={onViewHistory}
            className="btn-fire w-full py-2.5"
          >
            VIEW HISTORY
          </button>
          <button
            type="button"
            onClick={onDone}
            className="btn-dark-outline w-full py-2.5"
          >
            DASHBOARD
          </button>
        </div>
      </div>
    </div>
  );
};
