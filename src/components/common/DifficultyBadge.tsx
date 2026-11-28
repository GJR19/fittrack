import React from 'react';
import { DifficultyLevel } from '../../types';

interface DifficultyBadgeProps {
  difficulty: DifficultyLevel;
}

const BADGE_STYLES: Record<DifficultyLevel, string> = {
  Beginner: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Intermediate: 'border-[#FF6B25]/45 bg-[#FF6B25]/10 text-[#FF8A24]',
  Advanced: 'border-[#EF2929]/50 bg-[#EF2929]/10 text-[#EF2929]',
};

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({ difficulty }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${BADGE_STYLES[difficulty]}`}
    >
      {difficulty}
    </span>
  );
};
