import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { WorkoutSessionRecord } from '../../types';
import { estimateCalories } from '../../utils/formatters';
import { useAuth } from '../../hooks/useAuth';

interface HistoryEditModalProps {
  record: WorkoutSessionRecord | null;
  onSave: (updated: WorkoutSessionRecord) => void;
  onClose: () => void;
}

export const HistoryEditModal: React.FC<HistoryEditModalProps> = ({
  record,
  onSave,
  onClose,
}) => {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(0);

  useEffect(() => {
    if (record) {
      setName(record.name);
      setDate(record.date);
      setDurationMinutes(Math.round(record.durationSeconds / 60));
    }
  }, [record]);

  if (!record) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const durationSeconds = Math.max(0, durationMinutes) * 60;
    const totalSets = record.exercises.reduce((s, ex) => s + ex.sets.length, 0);
    const recalculatedCalories = estimateCalories(
      durationSeconds,
      totalSets,
      user?.weightKg ?? 76
    );
    onSave({
      ...record,
      name: name.trim() || record.name,
      date,
      durationSeconds,
      estimatedCalories: recalculatedCalories,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="card-surface w-full max-w-md border-[#323A4F] shadow-2xl">
        <div className="p-5 border-b border-[#252B3B] flex items-center justify-between">
          <h2 className="font-display font-extrabold uppercase text-lg text-white">
            EDIT WORKOUT RECORD
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#6E7891] hover:text-white p-1"
            aria-label="Close edit modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
              WORKOUT NAME
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-dark"
              required
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
              DATE
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-dark"
              required
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
              DURATION (MINUTES)
            </label>
            <input
              type="number"
              min={0}
              value={durationMinutes}
              onChange={(e) =>
                setDurationMinutes(Math.max(0, parseInt(e.target.value, 10) || 0))
              }
              className="input-dark"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-dark-outline px-4 py-2"
            >
              CANCEL
            </button>
            <button type="submit" className="btn-fire px-5 py-2">
              <Save className="w-3.5 h-3.5" />
              <span>SAVE CHANGES</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
