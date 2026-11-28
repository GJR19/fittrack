import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string;
  subtext?: string;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  subtext,
  icon,
}) => {
  return (
    <div className="stat-card-surface p-5 flex flex-col justify-between min-h-[124px] hover:border-[#323A4F] transition-colors">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
          {label}
        </span>
        <span className="text-[#FF6B25]">{icon}</span>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display font-extrabold text-3xl text-white tracking-tight">
            {value}
          </span>
          {unit && (
            <span className="font-mono text-xs text-[#A5AEC0]">{unit}</span>
          )}
        </div>
        {subtext && (
          <p className="font-mono text-[11px] text-[#6E7891] mt-1">{subtext}</p>
        )}
      </div>
    </div>
  );
};
