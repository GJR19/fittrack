import React from 'react';
import { X, Clock, Flame, Calendar } from 'lucide-react';
import { WorkoutSessionRecord } from '../../types';
import { formatDisplayDate, formatDurationShort } from '../../utils/formatters';

interface HistoryDetailModalProps {
  record: WorkoutSessionRecord | null;
  onClose: () => void;
}

export const HistoryDetailModal: React.FC<HistoryDetailModalProps> = ({
  record,
  onClose,
}) => {
  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="card-surface w-full max-w-2xl max-h-[85vh] flex flex-col border-[#323A4F] shadow-2xl">
        <div className="p-6 border-b border-[#252B3B] flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
              WORKOUT LOG
            </p>
            <h2 className="font-editorial font-black uppercase text-2xl text-white mt-1">
              {record.name}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-2 font-mono text-[11px] text-[#A5AEC0]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FF6B25]" />
                {formatDisplayDate(record.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF6B25]" />
                {formatDurationShort(record.durationSeconds)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#FF6B25]" />
                ~{record.estimatedCalories} kcal
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-[#6E7891] hover:text-white p-1"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {record.exercises.map((ex, idx) => (
            <div
              key={`${ex.exerciseId}-${idx}`}
              className="bg-[#0C1018] border border-[#252B3B] p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-bold uppercase text-sm text-white">
                  {ex.exerciseName}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF8A24]">
                  {ex.category}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7891] pb-2 border-b border-[#252B3B]">
                <span>SET</span>
                <span>REPS</span>
                <span>WEIGHT</span>
              </div>
              <div className="divide-y divide-[#252B3B]/60">
                {ex.sets.map((s) => (
                  <div
                    key={s.setNumber}
                    className="grid grid-cols-3 gap-2 py-2 font-mono text-xs text-white"
                  >
                    <span className="text-[#A5AEC0]">S{s.setNumber}</span>
                    <span>{s.reps}</span>
                    <span>{s.weightKg ? `${s.weightKg} kg` : 'Bodyweight'}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-[#252B3B] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-dark-outline px-5 py-2"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
