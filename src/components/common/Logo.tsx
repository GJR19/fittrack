import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  to?: string;
  size?: 'sm' | 'md';
}

export const Logo: React.FC<LogoProps> = ({ to = '/', size = 'md' }) => {
  const boxSize = size === 'sm' ? 'w-6 h-6 text-xs' : 'w-7 h-7 text-sm';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group select-none">
      <span
        className={`${boxSize} rounded-[4px] bg-gradient-to-br from-[#EF2929] via-[#FF6B25] to-[#FF8A24] flex items-center justify-center font-display font-black italic text-[#0C1018] shadow-sm transition-transform group-hover:scale-105`}
      >
        F
      </span>
      <span
        className={`${textSize} font-display font-black uppercase tracking-tight leading-none`}
      >
        <span className="text-white">FIT</span>
        <span className="text-[#FF6B25]">TRACK</span>
      </span>
    </Link>
  );
};
