import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Dumbbell, Flame, Timer } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { useAuth } from '../../hooks/useAuth';

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1474546652694-a33dd8161d66?auto=format&fit=crop&w=1800&q=80';

export const FinalCtaSection: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative py-28 overflow-hidden bg-[#0C1018] border-t border-[#252B3B]/60">
      <img
        src={CTA_IMAGE}
        alt="Running track lanes"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C1018] via-[#0C1018]/75 to-[#0C1018]" />

      <div className="relative z-10 max-w-2xl mx-auto px-5 text-center">
        <Reveal>
          <h2 className="font-editorial font-black uppercase text-5xl sm:text-6xl text-white">
            EVERY REP
            <br />
            <span className="text-gradient-fire">COUNTS.</span>
          </h2>
        </Reveal>

        <Reveal delay={90}>
          <p className="text-[#A5AEC0] text-sm sm:text-base mt-5 max-w-md mx-auto leading-relaxed">
            Create your free account, plan your first session and make today count.
          </p>
        </Reveal>

        <Reveal delay={170}>
          <div className="mt-8">
            <Link
              to={isAuthenticated ? '/dashboard' : '/register'}
              className="btn-fire px-7 py-3.5"
            >
              <span>START YOUR JOURNEY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
            <span className="inline-flex items-center gap-1.5">
              <Dumbbell className="w-3.5 h-3.5 text-[#FF6B25]" />
              37 EXERCISES
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Timer className="w-3.5 h-3.5 text-[#FF6B25]" />
              LIVE TRACKING
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#FF6B25]" />
              REAL HISTORY
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
