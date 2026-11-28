import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Flame,
  Pause,
  Play,
  Square,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { WorkoutSummaryModal } from '../components/workouts/WorkoutSummaryModal';
import { useAuth } from '../hooks/useAuth';
import { useFitTrackData } from '../hooks/useFitTrackData';
import { CompletedExerciseLog, WorkoutSessionRecord } from '../types';
import {
  estimateCalories,
  formatTimer,
  getTodayIsoDate,
  parseDefaultReps,
} from '../utils/formatters';

export const TrackWorkoutPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { plans, addWorkoutSession } = useFitTrackData();

  const queryPlanId = searchParams.get('planId');
  const [selectedPlanId, setSelectedPlanId] = useState<string>(() => {
    if (queryPlanId && plans.some((p) => p.id === queryPlanId)) return queryPlanId;
    return plans[0]?.id ?? '';
  });

  const selectedPlan = useMemo(
    () => plans.find((p) => p.id === selectedPlanId) ?? plans[0],
    [plans, selectedPlanId]
  );

  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState<number | null>(null);
  const [logs, setLogs] = useState<CompletedExerciseLog[]>([]);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [savedSummary, setSavedSummary] = useState<WorkoutSessionRecord | null>(
    null
  );

  useEffect(() => {
    if (!isActive || isPaused) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setBreakSecondsLeft((prev) => {
        if (prev === null) return null;
        return prev <= 1 ? null : prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isActive, isPaused]);

  const handleBeginWorkout = () => {
    if (!selectedPlan) return;
    const initialLogs: CompletedExerciseLog[] = selectedPlan.exercises.map((ex) => {
      const defaultReps = parseDefaultReps(ex.repsOrTime);
      return {
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        category: ex.category,
        sets: Array.from({ length: ex.sets }, (_, idx) => ({
          setNumber: idx + 1,
          reps: defaultReps,
          weightKg: ex.targetKg ?? 0,
          completed: false,
        })),
      };
    });
    setLogs(initialLogs);
    setElapsedSeconds(0);
    setBreakSecondsLeft(null);
    setIsPaused(false);
    setIsActive(true);
  };

  const totalSets = logs.reduce((acc, ex) => acc + ex.sets.length, 0);
  const completedSets = logs.reduce(
    (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
    0
  );
  const progressPct =
    totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;

  const updateSetField = (
    exIdx: number,
    setIdx: number,
    patch: Partial<{ reps: number; weightKg: number; completed: boolean }>
  ) => {
    const nextLogs = logs.map((ex, i) =>
      i !== exIdx
        ? ex
        : {
            ...ex,
            sets: ex.sets.map((s, j) => (j !== setIdx ? s : { ...s, ...patch })),
          }
    );
    setLogs(nextLogs);

    if (patch.completed === true) {
      const nextCompletedCount = nextLogs.reduce(
        (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
        0
      );
      const restSeconds = selectedPlan?.exercises[exIdx]?.restSeconds ?? 0;
      if (restSeconds > 0 && nextCompletedCount < totalSets) {
        setBreakSecondsLeft(restSeconds);
      } else {
        setBreakSecondsLeft(null);
      }
    }
  };

  const [savingSession, setSavingSession] = useState(false);

  const handleFinishWorkout = async () => {
    if (!selectedPlan || savingSession) return;
    setIsPaused(true);
    setBreakSecondsLeft(null);
    setSavingSession(true);
    try {
      const weightKg = user?.weightKg ?? 76;
      const calories = estimateCalories(elapsedSeconds, completedSets, weightKg);
      const created = await addWorkoutSession({
        planId: selectedPlan.id,
        name: selectedPlan.name,
        date: getTodayIsoDate(),
        durationSeconds: elapsedSeconds,
        estimatedCalories: calories,
        exercises: logs,
      });
      setSavedSummary(created);
      setIsActive(false);
    } finally {
      setSavingSession(false);
    }
  };

  const handleDiscardConfirm = () => {
    setIsActive(false);
    setIsPaused(false);
    setElapsedSeconds(0);
    setBreakSecondsLeft(null);
    setLogs([]);
    setDiscardOpen(false);
  };

  if (!isActive) {
    return (
      <div>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5AEC0] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>DASHBOARD</span>
        </Link>

        <div className="mt-4">
          <SectionLabel text="TRACK WORKOUT" />
          <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
            START YOUR <span className="text-gradient-fire">ENGINE</span>
          </h1>
        </div>

        {!selectedPlan ? (
          <div className="card-surface p-10 text-center mt-6">
            <h2 className="font-display font-extrabold uppercase text-xl text-white">
              NO PLANS AVAILABLE
            </h2>
            <p className="text-sm text-[#A5AEC0] mt-2">
              Create a workout plan first so you can track sets, reps, and weights.
            </p>
            <Link to="/plans/new" className="btn-fire px-5 py-2.5 mt-5">
              CREATE A PLAN
            </Link>
          </div>
        ) : (
          <div className="card-surface p-6 mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
                  READY TO START
                </p>
                <h2 className="font-display font-extrabold uppercase text-2xl text-white mt-1.5">
                  {selectedPlan.name}
                </h2>
              </div>

              {plans.length > 1 && (
                <select
                  value={selectedPlan.id}
                  onChange={(e) => setSelectedPlanId(e.target.value)}
                  className="input-dark sm:w-64"
                  aria-label="Select workout plan"
                >
                  {plans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="mt-5 divide-y divide-[#252B3B] border-y border-[#252B3B]">
              {selectedPlan.exercises.map((ex) => (
                <div
                  key={ex.id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <span className="font-display font-bold uppercase text-sm text-white">
                    {ex.exerciseName}
                  </span>
                  <span className="font-mono text-xs text-[#A5AEC0]">
                    {ex.sets} × {ex.repsOrTime}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleBeginWorkout}
              className="btn-fire px-6 py-3 mt-6"
            >
              <Play className="w-3.5 h-3.5" />
              <span>BEGIN WORKOUT</span>
            </button>
          </div>
        )}

        <WorkoutSummaryModal
          session={savedSummary}
          onViewHistory={() => {
            setSavedSummary(null);
            navigate('/history');
          }}
          onDone={() => {
            setSavedSummary(null);
            navigate('/dashboard');
          }}
        />
      </div>
    );
  }

  return (
    <div>
      {/* Active Workout Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionLabel text="WORKOUT IN PROGRESS" />
          <h1 className="font-editorial font-black uppercase text-3xl text-white">
            {selectedPlan?.name}
          </h1>
        </div>

        <div className="flex items-center gap-4 sm:justify-end">
          {breakSecondsLeft !== null && breakSecondsLeft > 0 && (
            <div
              data-testid="break-timer"
              className="bg-[#0F1420] border border-[#FF6B25]/70 rounded-[4px] px-3 py-1.5 flex items-center gap-2.5"
            >
              <Timer className="w-3.5 h-3.5 text-[#FF8A24] shrink-0" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#FF8A24] leading-none">
                  BREAK
                </p>
                <p className="font-mono font-bold text-base text-white tabular-nums leading-tight mt-0.5">
                  {formatTimer(breakSecondsLeft)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBreakSecondsLeft(null)}
                className="text-[#6E7891] hover:text-white p-0.5 ml-0.5"
                aria-label="Skip break timer"
                title="Skip break"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="sm:text-right">
            <div className="font-mono font-bold text-4xl sm:text-5xl text-white tracking-wider tabular-nums">
              {formatTimer(elapsedSeconds)}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7891] mt-1">
              {completedSets}/{totalSets} SETS · {progressPct}%
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-[3px] bg-[#252B3B] mt-5 overflow-hidden">
        <div
          className="h-full bg-gradient-fire transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="btn-dark-outline px-4 py-2"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>RESUME</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>PAUSE</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleFinishWorkout}
            className="btn-dark-outline px-4 py-2 border-[#FF6B25]/60 hover:border-[#FF6B25]"
          >
            <Square className="w-3.5 h-3.5" />
            <span>FINISH WORKOUT</span>
          </button>

          <button
            type="button"
            onClick={() => setDiscardOpen(true)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AEC0] hover:text-[#EF2929] px-2 py-2 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>DISCARD</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6E7891]">
          <Flame className="w-3.5 h-3.5 text-[#FF6B25]" />
          <span>calories are estimated on finish</span>
        </div>
      </div>

      {/* Exercise Tracking Cards */}
      <div className="mt-6 space-y-4">
        {logs.map((ex, exIdx) => {
          const doneCount = ex.sets.filter((s) => s.completed).length;
          return (
            <div key={`${ex.exerciseId}-${exIdx}`} className="card-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display font-extrabold uppercase text-base text-white">
                  {ex.exerciseName}
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7891]">
                  {doneCount}/{ex.sets.length} SETS DONE
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {ex.sets.map((set, setIdx) => (
                  <div
                    key={set.setNumber}
                    className={`border px-4 py-3 flex flex-wrap items-center gap-4 transition-colors ${
                      set.completed
                        ? 'border-[#FF6B25]/50 bg-[#151C2C]'
                        : 'border-[#252B3B] bg-[#0D121D]'
                    }`}
                  >
                    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={set.completed}
                        onChange={(e) =>
                          updateSetField(exIdx, setIdx, {
                            completed: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#FF6B25] rounded cursor-pointer"
                      />
                      <span className="font-mono text-xs text-[#A5AEC0] w-8">
                        S{set.setNumber}
                      </span>
                    </label>

                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        value={set.reps}
                        onChange={(e) =>
                          updateSetField(exIdx, setIdx, {
                            reps: Math.max(0, parseInt(e.target.value, 10) || 0),
                          })
                        }
                        className="input-dark w-20 py-1.5 text-center font-mono"
                        aria-label={`Reps for set ${set.setNumber}`}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7891]">
                        REPS
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        step={0.5}
                        value={set.weightKg || ''}
                        placeholder="kg"
                        onChange={(e) =>
                          updateSetField(exIdx, setIdx, {
                            weightKg: Math.max(0, parseFloat(e.target.value) || 0),
                          })
                        }
                        className="input-dark w-24 py-1.5 text-center font-mono"
                        aria-label={`Weight in kg for set ${set.setNumber}`}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7891]">
                        KG
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmModal
        open={discardOpen}
        title="Discard Workout?"
        message="Your current timer and logged sets will be discarded without saving."
        confirmLabel="Discard Session"
        onConfirm={handleDiscardConfirm}
        onCancel={() => setDiscardOpen(false)}
      />
    </div>
  );
};
