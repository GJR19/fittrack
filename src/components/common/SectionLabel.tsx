import React from 'react';

interface SectionLabelProps {
  text: string;
  light?: boolean;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ text, light = false }) => {
  return (
    <div className="inline-flex items-center gap-3 mb-3">
      <span className="w-6 h-[1px] bg-[#FF6B25]" />
      <span
        className={`font-mono text-[11px] uppercase tracking-[0.2em] font-semibold ${
          light ? 'text-[#FF6B25]' : 'text-[#FF8A24]'
        }`}
      >
        {text}
      </span>
    </div>
  );
};
