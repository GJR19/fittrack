import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '../common/SectionLabel';
import { useAuth } from '../../hooks/useAuth';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1800&q=80';

const STATS = [
  { value: '37', label: 'EXERCISES IN LIBRARY' },
  { value: '8', label: 'MUSCLE CATEGORIES' },
  { value: '7', label: 'DIFFERENT EQUIPMENTS' },
  { value: '100%', label: 'YOUR DATA, YOUR ACCOUNT' },
];

export const HeroSection: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#0C1018]"
    >
      {/* Background Photo & Atmospheric Dark Overlays */}
      <img
        src={HERO_IMAGE}
        alt="Athlete training on a track stadium at dusk"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0C1018]/95 via-[#0C1018]/78 to-[#0C1018]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1018] via-transparent to-[#0C1018]/65" />

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-16">
        <SectionLabel text="FITNESS. PERFORMANCE. CONSISTENCY." />

        <h1 className="font-editorial font-black uppercase text-5xl sm:text-6xl lg:text-[72px] text-white tracking-tight">
          YOUR NEXT
          <br />
          <span className="text-gradient-fire">LEVEL STARTS</span>
          <br />
          HERE.
        </h1>

        <p className="text-[#D1D6E2] text-base sm:text-lg mt-6 max-w-lg leading-relaxed">
          Build better habits, create personalized workout plans and track every step
          of your fitness journey.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="btn-fire px-6 py-3.5"
          >
            <span>START TRAINING</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link to="/exercises" className="btn-dark-outline px-6 py-3.5">
            EXPLORE EXERCISES
          </Link>
        </div>
      </div>

      {/* Bottom Capabilities Strip */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 sm:px-8 pb-10">
        <div className="border-t border-[#252B3B]/90 pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E7891] mb-4">
            PLATFORM CAPABILITIES — ILLUSTRATIVE, NOT USER STATISTICS
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-black text-3xl text-white">
                  {stat.value}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AEC0] mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
