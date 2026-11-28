import React, { useMemo, useState } from 'react';
import { Eye, Pencil, Search, Trash2 } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { Reveal } from '../components/common/Reveal';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { HistoryDetailModal } from '../components/workouts/HistoryDetailModal';
import { HistoryEditModal } from '../components/workouts/HistoryEditModal';
import { useFitTrackData } from '../hooks/useFitTrackData';
import { WorkoutSessionRecord } from '../types';
import { formatDisplayDate, formatDurationShort } from '../utils/formatters';

export const HistoryPage: React.FC = () => {
  const { history, updateWorkoutSession, deleteWorkoutSession } =
    useFitTrackData();

  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [viewRecord, setViewRecord] = useState<WorkoutSessionRecord | null>(null);
  const [editRecord, setEditRecord] = useState<WorkoutSessionRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<WorkoutSessionRecord | null>(
    null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return history.filter((item) => {
      if (q && !item.name.toLowerCase().includes(q)) return false;
      if (fromDate && item.date < fromDate) return false;
      if (toDate && item.date > toDate) return false;
      return true;
    });
  }, [history, search, fromDate, toDate]);

  return (
    <div>
      <SectionLabel text="WORKOUT HISTORY" />
      <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
        THE <span className="text-gradient-fire">RECORD</span>
      </h1>
      <p className="text-sm text-[#A5AEC0] mt-2 max-w-xl">
        Every completed session lives here — view the log, fix a typo, or remove a
        record. Changes persist to your account.
      </p>

      {/* Filters */}
      <div className="card-surface p-3.5 mt-7 flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6E7891] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search workouts..."
            className="input-dark pl-10"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] shrink-0">
            FROM
          </span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="input-dark"
            aria-label="From date"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] shrink-0">
            TO
          </span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="input-dark"
            aria-label="To date"
          />
        </div>
      </div>

      {/* Table */}
      <Reveal delay={80}>
        <div className="card-surface mt-5 overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-display font-extrabold uppercase text-lg text-white">
              NO WORKOUT RECORDS FOUND
            </p>
            <p className="text-xs text-[#A5AEC0] mt-1.5">
              {history.length === 0
                ? 'Complete a workout session to start building your training log.'
                : 'Adjust your search query or date filters to view matching records.'}
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#252B3B] font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
                <th className="py-3.5 px-5 font-medium">DATE</th>
                <th className="py-3.5 px-5 font-medium">WORKOUT</th>
                <th className="py-3.5 px-5 font-medium">DURATION</th>
                <th className="py-3.5 px-5 font-medium">EXERCISES</th>
                <th className="py-3.5 px-5 font-medium">EST. KCAL</th>
                <th className="py-3.5 px-5 font-medium text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252B3B]/80 text-sm">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-[#141A29] transition-colors"
                >
                  <td className="py-4 px-5 font-mono text-xs text-[#A5AEC0]">
                    {formatDisplayDate(item.date)}
                  </td>
                  <td className="py-4 px-5 font-display font-bold uppercase text-white">
                    {item.name}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-white">
                    {formatDurationShort(item.durationSeconds)}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-white">
                    {item.exercises.length}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-[#FF8A24]">
                    ~{item.estimatedCalories}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex items-center gap-3 text-[#6E7891]">
                      <button
                        type="button"
                        onClick={() => setViewRecord(item)}
                        className="hover:text-white transition-colors p-1"
                        aria-label={`View ${item.name}`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditRecord(item)}
                        className="hover:text-[#FF8A24] transition-colors p-1"
                        aria-label={`Edit ${item.name}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="hover:text-[#EF2929] transition-colors p-1"
                        aria-label={`Delete ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        </div>
      </Reveal>

      <HistoryDetailModal
        record={viewRecord}
        onClose={() => setViewRecord(null)}
      />

      <HistoryEditModal
        record={editRecord}
        onSave={async (updated) => {
          await updateWorkoutSession(updated);
          setEditRecord(null);
        }}
        onClose={() => setEditRecord(null)}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Workout Record"
        message={`Are you sure you want to delete "${deleteTarget?.name}" from your history?`}
        confirmLabel="Delete Record"
        onConfirm={async () => {
          if (deleteTarget) await deleteWorkoutSession(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
