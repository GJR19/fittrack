import React from 'react';
import { Link } from 'react-router-dom';
import { Exercise } from '../../types';
import { DifficultyBadge } from '../common/DifficultyBadge';

interface ExerciseCardProps {
  exercise: Exercise;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise }) => {
  return (
    <Link
      to={`/exercises/${exercise.id}`}
      className="card-surface overflow-hidden group hover:border-[#FF6B25]/70 transition-all duration-200 flex flex-col"
    >
      <div className="relative h-44 bg-[#0C1018] overflow-hidden">
        <img
          src={exercise.imageUrl}
          alt={exercise.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1420] via-black/25 to-black/45" />
        <span className="absolute top-3 left-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF8A24]">
          {exercise.category}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-extrabold uppercase text-[14px] text-white leading-snug group-hover:text-[#FF8A24] transition-colors">
              {exercise.name}
            </h3>
            <DifficultyBadge difficulty={exercise.difficulty} />
          </div>
          <p className="text-xs text-[#A5AEC0] mt-2 line-clamp-2 leading-relaxed">
            {exercise.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3.5 mt-4 border-t border-[#252B3B]/80 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7891]">
          <span className="truncate">{exercise.targetMuscle}</span>
          <span className="shrink-0">{exercise.equipment}</span>
        </div>
      </div>
    </Link>
  );
};
