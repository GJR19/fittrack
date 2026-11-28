import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '../common/SectionLabel';
import { Reveal } from '../common/Reveal';

const CONSISTENCY_IMAGE =
  'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1200&q=80';

const ITEMS = [
  {
    num: '01',
    title: 'MOMENTUM YOU CAN SEE',
    desc: 'Weekly and monthly charts turn scattered effort into a visible streak worth protecting.',
    to: '/analytics',
  },
  {
    num: '02',
    title: 'PROGRESSIVE OVERLOAD, TRACKED',
    desc: 'Max-weight history per exercise shows exactly when it is time to add plates.',
    to: '/analytics',
  },
  {
    num: '03',
    title: 'HONEST NUMBERS',
    desc: 'Duration comes from your timer; calories are clearly labelled as estimates from your profile.',
    to: '/history',
  },
  {
    num: '04',
    title: 'NOTHING LOST',
    desc: 'Every plan, set and session lives in your account — never lost in a browser tab.',
    to: '/plans',
  },
];

export const ConsistencySection: React.FC = () => {
  return (
    <section className="bg-[#0C1018] py-24 border-t border-[#252B3B]/60">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <Reveal variant="left" className="lg:col-span-5">
            <SectionLabel text="WORKOUT HISTORY" />
            <h2 className="font-editorial font-black uppercase text-4xl sm:text-5xl text-white">
              BUILT FOR
              <br />
              <span className="text-gradient-fire">CONSISTENCY</span>
            </h2>

            <div className="mt-8 border border-[#252B3B] overflow-hidden bg-[#0F1420] aspect-[4/3]">
              <img
                src={CONSISTENCY_IMAGE}
                alt="Athlete preparing a heavy barbell deadlift"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          {/* Right Numbered List */}
          <div className="lg:col-span-7 divide-y divide-[#252B3B] border-y border-[#252B3B]">
            {ITEMS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 90}>
                <Link
                  to={item.to}
                  className="py-7 flex items-start justify-between gap-6 group hover:bg-[#101624]/60 px-2 transition-colors"
                >
                  <div className="flex items-start gap-6">
                    <span className="font-mono text-xs font-bold text-[#EF2929] pt-1 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display font-extrabold uppercase text-lg text-white group-hover:text-[#FF8A24] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#A5AEC0] mt-1.5 leading-relaxed max-w-lg">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6E7891] group-hover:text-[#FF8A24] group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
