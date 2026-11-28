import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Pencil, Play, Trash2 } from 'lucide-react';
import { WorkoutPlan } from '../../types';
import { formatDisplayDate } from '../../utils/formatters';

interface PlanCardProps {
  plan: WorkoutPlan;
  onDelete: (plan: WorkoutPlan) => void;
}

export const PlanCard: React.FC<PlanCardProps> = ({ plan, onDelete }) => {
  const totalSets = plan.exercises.reduce((acc, ex) => acc + ex.sets, 0);

  return (
    <div className="card-surface p-5 flex flex-col justify-between hover:border-[#323A4F] transition-colors">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
            {formatDisplayDate(plan.date)}
          </span>
          <Calendar className="w-4 h-4 text-[#6E7891]" />
        </div>

        <h3 className="font-display font-extrabold uppercase text-xl text-white mt-2.5 tracking-tight">
          {plan.name}
        </h3>

        {plan.description && (
          <p className="text-xs text-[#A5AEC0] mt-1.5 line-clamp-2 leading-relaxed">
            {plan.description}
          </p>
        )}

        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E7891] mt-3">
          {plan.exercises.length} EXERCISES · {totalSets} SETS
        </p>
      </div>

      <div className="flex items-center gap-2.5 mt-6">
        <Link to={`/track?planId=${plan.id}`} className="btn-fire flex-1 py-2.5">
          <Play className="w-3.5 h-3.5" />
          <span>START</span>
        </Link>
        <Link
          to={`/plans/${plan.id}/edit`}
          className="btn-dark-outline px-3.5 py-2.5"
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>EDIT</span>
        </Link>
        <button
          type="button"
          onClick={() => onDelete(plan)}
          className="p-2.5 text-[#6E7891] hover:text-[#EF2929] border border-transparent hover:border-[#252B3B] rounded-[4px] transition-colors"
          aria-label={`Delete ${plan.name}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
