import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Plus, Save } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { PlanExerciseRow } from '../components/workouts/PlanExerciseRow';
import { EXERCISES } from '../data/exercises';
import { useFitTrackData } from '../hooks/useFitTrackData';
import { PlanExercise } from '../types';
import { getTodayIsoDate } from '../utils/formatters';

function buildPlanExercise(exerciseId: string): PlanExercise | null {
  const ex = EXERCISES.find((e) => e.id === exerciseId);
  if (!ex) return null;
  return {
    id: `pe-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    exerciseId: ex.id,
    exerciseName: ex.name,
    category: ex.category,
    sets: ex.recommendedSets,
    repsOrTime: ex.recommendedReps,
    targetKg: undefined,
    restSeconds: 90,
  };
}

export const PlanFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { plans, createPlan, updatePlan } = useFitTrackData();

  const existingPlan = useMemo(
    () => (id ? plans.find((p) => p.id === id) : undefined),
    [id, plans]
  );

  const preselectedExerciseId = searchParams.get('exerciseId');

  const todayIso = getTodayIsoDate();

  const [name, setName] = useState(existingPlan?.name ?? '');
  const [date, setDate] = useState(() => {
    const initial = existingPlan?.date ?? todayIso;
    return initial < todayIso ? todayIso : initial;
  });
  const [description, setDescription] = useState(existingPlan?.description ?? '');
  const [selectedExerciseId, setSelectedExerciseId] = useState('');
  const [exercises, setExercises] = useState<PlanExercise[]>(() => {
    if (existingPlan) return existingPlan.exercises;
    if (preselectedExerciseId) {
      const built = buildPlanExercise(preselectedExerciseId);
      return built ? [built] : [];
    }
    return [];
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const availableExercises = useMemo(() => {
    const addedIds = new Set(exercises.map((ex) => ex.exerciseId));
    return EXERCISES.filter((ex) => !addedIds.has(ex.id));
  }, [exercises]);

  const handleAddExercise = () => {
    if (!selectedExerciseId) return;
    if (exercises.some((ex) => ex.exerciseId === selectedExerciseId)) return;
    const built = buildPlanExercise(selectedExerciseId);
    if (!built) return;
    setExercises((prev) => [...prev, built]);
    setSelectedExerciseId('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a workout name.');
      return;
    }
    if (!date || date < todayIso) {
      setError('Workout date must be today or a future date.');
      return;
    }
    if (exercises.length === 0) {
      setError('Add at least one exercise to your workout plan.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (existingPlan) {
        await updatePlan({
          ...existingPlan,
          name: name.trim(),
          date,
          description: description.trim() || undefined,
          exercises,
        });
      } else {
        await createPlan({
          name: name.trim(),
          date,
          description: description.trim() || undefined,
          exercises,
        });
      }
      navigate('/plans');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to save workout plan.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Link
        to="/plans"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5AEC0] hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>MY PLANS</span>
      </Link>

      <div className="mt-4">
        <SectionLabel text={existingPlan ? 'EDIT PLAN' : 'NEW PLAN'} />
        <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
          PLAN YOUR <span className="text-gradient-fire">SESSION</span>
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="card-surface p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8">
              <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891] mb-2">
                WORKOUT NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Push Day — Strength"
                className="input-dark"
              />
            </div>

            <div className="md:col-span-4">
              <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891] mb-2">
                WORKOUT DATE
              </label>
              <input
                type="date"
                min={todayIso}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="input-dark"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891] mb-2">
              DESCRIPTION (OPTIONAL)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Heavy pressing work — chest, shoulders and triceps"
              className="input-dark"
            />
          </div>

          <div className="border-t border-[#252B3B] my-6" />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              value={selectedExerciseId}
              onChange={(e) => setSelectedExerciseId(e.target.value)}
              disabled={availableExercises.length === 0}
              className="input-dark sm:max-w-xs disabled:opacity-50"
              aria-label="Choose an exercise from the library"
            >
              <option value="">
                {availableExercises.length === 0
                  ? 'All exercises added'
                  : 'Choose an exercise from the library...'}
              </option>
              {availableExercises.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.name} — {ex.category}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddExercise}
              disabled={!selectedExerciseId}
              className="btn-dark-outline px-4 py-2.5 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>ADD EXERCISE</span>
            </button>
          </div>
        </div>

        {/* Exercise List or Empty State */}
        {exercises.length === 0 ? (
          <div className="border border-dashed border-[#252B3B] bg-[#0D121D] rounded-[2px] p-10 text-center">
            <h3 className="font-display font-extrabold uppercase text-base text-white">
              NO EXERCISES YET
            </h3>
            <p className="text-xs text-[#A5AEC0] mt-1.5">
              Add movements from the library above — sets, reps and targets are pre-filled
              from each exercise&apos;s recommendation.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {exercises.map((item, index) => (
              <PlanExerciseRow
                key={item.id}
                index={index}
                item={item}
                onChange={(updated) =>
                  setExercises((prev) =>
                    prev.map((p) => (p.id === updated.id ? updated : p))
                  )
                }
                onRemove={(remId) =>
                  setExercises((prev) => prev.filter((p) => p.id !== remId))
                }
              />
            ))}
          </div>
        )}

        {error && (
          <p className="text-xs font-mono text-[#EF2929] bg-[#EF2929]/10 border border-[#EF2929]/30 px-4 py-2.5 rounded-[4px]">
            {error}
          </p>
        )}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="btn-fire px-5 py-3 disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>
              {saving
                ? 'SAVING...'
                : existingPlan
                ? 'SAVE CHANGES'
                : 'CREATE PLAN'}
            </span>
          </button>
          <Link
            to="/plans"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AEC0] hover:text-white px-3 py-2 transition-colors"
          >
            CANCEL
          </Link>
        </div>
      </form>
    </div>
  );
};
