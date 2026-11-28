import React, { createContext, useContext, useEffect, useState } from 'react';
import { workoutService } from '../services/workoutService';
import { WorkoutPlan, WorkoutSessionRecord } from '../types';
import { useAuth } from './useAuth';

interface FitTrackDataContextValue {
  plans: WorkoutPlan[];
  history: WorkoutSessionRecord[];
  loading: boolean;
  dataError: string | null;
  clearDataError: () => void;
  createPlan: (plan: Omit<WorkoutPlan, 'id' | 'createdAt'>) => Promise<void>;
  updatePlan: (plan: WorkoutPlan) => Promise<void>;
  deletePlan: (planId: string) => Promise<void>;
  addWorkoutSession: (
    session: Omit<WorkoutSessionRecord, 'id'>
  ) => Promise<WorkoutSessionRecord>;
  updateWorkoutSession: (session: WorkoutSessionRecord) => Promise<void>;
  deleteWorkoutSession: (id: string) => Promise<void>;
}

const FitTrackDataContext = createContext<FitTrackDataContextValue | null>(null);

export const FitTrackDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user, isAuthenticated } = useAuth();
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [history, setHistory] = useState<WorkoutSessionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !user?.id) {
      setPlans([]);
      setHistory([]);
      setDataError(null);
      return;
    }

    let active = true;
    setLoading(true);
    setDataError(null);

    Promise.all([
      workoutService.fetchPlans(user.id),
      workoutService.fetchHistory(user.id),
    ])
      .then(([fetchedPlans, fetchedHistory]) => {
        if (!active) return;
        setPlans(fetchedPlans);
        setHistory(fetchedHistory);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setDataError(
          err instanceof Error ? err.message : 'Failed to load workout data.'
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAuthenticated, user?.id]);

  const requireUserId = (): string => {
    if (!user?.id) throw new Error('You must be signed in to perform this action.');
    return user.id;
  };

  const createPlan = async (plan: Omit<WorkoutPlan, 'id' | 'createdAt'>) => {
    const userId = requireUserId();
    const created = await workoutService.createPlan(userId, plan);
    setPlans((prev) => [created, ...prev]);
  };

  const updatePlan = async (plan: WorkoutPlan) => {
    const userId = requireUserId();
    const saved = await workoutService.updatePlan(userId, plan);
    setPlans((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
  };

  const deletePlan = async (planId: string) => {
    const userId = requireUserId();
    await workoutService.deletePlan(userId, planId);
    setPlans((prev) => prev.filter((p) => p.id !== planId));
  };

  const addWorkoutSession = async (
    session: Omit<WorkoutSessionRecord, 'id'>
  ) => {
    const userId = requireUserId();
    const created = await workoutService.addWorkoutSession(userId, session);
    setHistory((prev) => [created, ...prev]);
    return created;
  };

  const updateWorkoutSession = async (session: WorkoutSessionRecord) => {
    const userId = requireUserId();
    const saved = await workoutService.updateWorkoutSession(userId, session);
    setHistory((prev) => prev.map((h) => (h.id === saved.id ? saved : h)));
  };

  const deleteWorkoutSession = async (id: string) => {
    const userId = requireUserId();
    await workoutService.deleteWorkoutSession(userId, id);
    setHistory((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <FitTrackDataContext.Provider
      value={{
        plans,
        history,
        loading,
        dataError,
        clearDataError: () => setDataError(null),
        createPlan,
        updatePlan,
        deletePlan,
        addWorkoutSession,
        updateWorkoutSession,
        deleteWorkoutSession,
      }}
    >
      {children}
    </FitTrackDataContext.Provider>
  );
};

export function useFitTrackData(): FitTrackDataContextValue {
  const ctx = useContext(FitTrackDataContext);
  if (!ctx) {
    throw new Error('useFitTrackData must be used inside FitTrackDataProvider');
  }
  return ctx;
}
