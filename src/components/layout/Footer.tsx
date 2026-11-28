import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { Reveal } from '../common/Reveal';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';

export const Footer: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const visibleColumns = isAuthenticated
    ? FOOTER_COLUMNS.filter((col) => col.heading !== 'ACCOUNT')
    : FOOTER_COLUMNS;

  return (
    <footer className="bg-[#0C1018] border-t border-[#252B3B] pt-16 pb-8">
      <Reveal className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo to="/" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF8A24] mt-4">
              TRAIN SMARTER. MOVE STRONGER.
            </p>
            <p className="text-sm text-[#A5AEC0] mt-3 max-w-xs leading-relaxed">
              Build better habits, create personalized workout plans and track every step
              of your fitness journey.
            </p>
          </div>

          {/* Link Columns */}
          <div
            className={`md:col-span-7 grid grid-cols-2 ${
              visibleColumns.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
            } gap-8`}
          >
            {visibleColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white mb-4">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-[#A5AEC0] hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#252B3B] mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-[#6E7891]">
            © 2026 FITTRACK. Every rep counts.
          </p>
          <p className="font-mono text-[11px] text-[#A5AEC0]">
            built with <span aria-label="love">❤️</span> by{' '}
            <a
              href="https://github.com/GJR19"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold text-white hover:text-[#FF8A24] tracking-[0.08em] transition-colors"
            >
              GURURAJ REDDY
            </a>
          </p>
        </div>
      </Reveal>
    </footer>
  );
};
