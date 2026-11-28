import React from 'react';
import { Trash2 } from 'lucide-react';
import { PlanExercise } from '../../types';

interface PlanExerciseRowProps {
  index: number;
  item: PlanExercise;
  onChange: (updated: PlanExercise) => void;
  onRemove: (id: string) => void;
}

export const PlanExerciseRow: React.FC<PlanExerciseRowProps> = ({
  index,
  item,
  onChange,
  onRemove,
}) => {
  return (
    <div className="card-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold text-[#EF2929]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="font-display font-extrabold uppercase text-base text-white">
            {item.exerciseName}
          </h4>
        </div>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="text-[#6E7891] hover:text-[#EF2929] p-1.5 transition-colors"
          aria-label={`Remove ${item.exerciseName}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
            SETS
          </label>
          <input
            type="number"
            min={1}
            max={20}
            value={item.sets}
            onChange={(e) =>
              onChange({
                ...item,
                sets: Math.max(1, parseInt(e.target.value, 10) || 1),
              })
            }
            className="input-dark"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
            REPS / TIME
          </label>
          <input
            type="text"
            value={item.repsOrTime}
            onChange={(e) => onChange({ ...item, repsOrTime: e.target.value })}
            placeholder="8-12"
            className="input-dark"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
            TARGET KG
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={item.targetKg ?? ''}
            onChange={(e) =>
              onChange({
                ...item,
                targetKg:
                  e.target.value === '' ? undefined : parseFloat(e.target.value),
              })
            }
            placeholder="optional"
            className="input-dark"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
            REST (SEC)
          </label>
          <input
            type="number"
            min={0}
            step={1}
            value={item.restSeconds}
            onChange={(e) =>
              onChange({
                ...item,
                restSeconds: Math.max(0, parseInt(e.target.value, 10) || 0),
              })
            }
            placeholder="90"
            className="input-dark"
          />
        </div>
      </div>
    </div>
  );
};
