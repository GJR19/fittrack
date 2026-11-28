import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Timer } from 'lucide-react';
import { WorkoutPlan } from '../../types';

interface TodaysWorkoutCardProps {
  plan: WorkoutPlan | undefined;
}

export const TodaysWorkoutCard: React.FC<TodaysWorkoutCardProps> = ({ plan }) => {
  if (!plan) {
    return (
      <div className="bg-[#0F1420] border border-[#252B3B] border-l-2 border-l-[#FF6B25] rounded-[2px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
            <Calendar className="w-3.5 h-3.5" />
            <span>TODAY&apos;S WORKOUT</span>
          </div>
          <h2 className="font-display font-extrabold uppercase text-xl text-white mt-2">
            NO SESSION SCHEDULED
          </h2>
          <p className="font-mono text-[11px] text-[#6E7891] mt-1">
            Create a workout plan or pick one from your saved routines.
          </p>
        </div>
        <Link to="/plans/new" className="btn-fire px-5 py-3 shrink-0">
          CREATE A PLAN
        </Link>
      </div>
    );
  }

  const totalSets = plan.exercises.reduce((acc, ex) => acc + ex.sets, 0);

  return (
    <div className="bg-[#0F1420] border border-[#252B3B] border-l-2 border-l-[#EF2929] rounded-[2px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
          <Calendar className="w-3.5 h-3.5" />
          <span>TODAY&apos;S WORKOUT</span>
        </div>
        <h2 className="font-display font-extrabold uppercase text-2xl text-white mt-1.5 tracking-tight">
          {plan.name}
        </h2>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5AEC0] mt-1">
          {plan.exercises.length} EXERCISES · {totalSets} SETS
        </p>
      </div>

      <Link
        to={`/track?planId=${plan.id}`}
        className="btn-fire px-5 py-3 shrink-0"
      >
        <Timer className="w-4 h-4" />
        <span>START WORKOUT</span>
      </Link>
    </div>
  );
};
