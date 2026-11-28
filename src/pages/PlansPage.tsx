import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { Reveal } from '../components/common/Reveal';
import { PlanCard } from '../components/workouts/PlanCard';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { useFitTrackData } from '../hooks/useFitTrackData';
import { WorkoutPlan } from '../types';

export const PlansPage: React.FC = () => {
  const { plans, deletePlan } = useFitTrackData();
  const [planToDelete, setPlanToDelete] = useState<WorkoutPlan | null>(null);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionLabel text="WORKOUT PLANNER" />
          <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
            MY <span className="text-gradient-fire">PLANS</span>
          </h1>
        </div>
        <Link to="/plans/new" className="btn-fire px-4 py-2.5 self-start sm:self-auto">
          <Plus className="w-3.5 h-3.5" />
          <span>NEW PLAN</span>
        </Link>
      </div>

      {plans.length === 0 ? (
        <div className="card-surface p-12 text-center mt-8">
          <h2 className="font-display font-extrabold uppercase text-xl text-white">
            NO WORKOUT PLANS YET
          </h2>
          <p className="text-sm text-[#A5AEC0] mt-2">
            Build your first training session by selecting movements from the library.
          </p>
          <Link to="/plans/new" className="btn-fire px-5 py-2.5 mt-6">
            <Plus className="w-3.5 h-3.5" />
            <span>CREATE YOUR FIRST PLAN</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
          {plans.map((plan, idx) => (
            <Reveal key={plan.id} delay={(idx % 3) * 75}>
              <PlanCard
                plan={plan}
                onDelete={(p) => setPlanToDelete(p)}
              />
            </Reveal>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(planToDelete)}
        title="Delete Workout Plan"
        message={`Are you sure you want to delete "${planToDelete?.name}"? This cannot be undone.`}
        confirmLabel="Delete Plan"
        onConfirm={async () => {
          if (planToDelete) {
            await deletePlan(planToDelete.id);
          }
          setPlanToDelete(null);
        }}
        onCancel={() => setPlanToDelete(null)}
      />
    </div>
  );
};
