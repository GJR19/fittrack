import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '../common/SectionLabel';
import { Reveal } from '../common/Reveal';

const STEPS = [
  {
    num: '01',
    title: 'PICK YOUR EXERCISES',
    desc: 'Browse a curated library of 37 movements with instructions, muscle targets and recommended sets and reps.',
  },
  {
    num: '02',
    title: 'SET YOUR TARGETS',
    desc: 'Choose the date, add sets, reps, target weights and rest times — the plan is saved to your account.',
  },
  {
    num: '03',
    title: 'EXECUTE AND RECORD',
    desc: 'Start the workout from your plan, tick off every set, log real weights and finish with a full summary.',
  },
];

export const PlannerIntroSection: React.FC = () => {
  return (
    <section id="planner" className="bg-[#F4F2ED] text-[#101522] py-24">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <Reveal variant="left" className="lg:col-span-5">
            <SectionLabel text="WORKOUT PLANNER" light />
            <h2 className="font-editorial font-black uppercase text-4xl sm:text-5xl text-[#0C1018]">
              PLAN YOUR
              <br />
              PERFORMANCE
            </h2>
            <p className="text-[#4A5568] text-[15px] leading-relaxed mt-5 max-w-md">
              Your session starts before you touch a weight. Build the plan, commit to the
              date, and walk into the gym with every set already decided.
            </p>
            <Link
              to="/plans/new"
              className="mt-8 inline-flex items-center gap-2.5 bg-[#0C1018] hover:bg-[#1B2336] text-white font-mono text-[11px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 rounded-[4px] transition-colors"
            >
              <span>CREATE A PLAN</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {/* Right Column */}
          <div className="lg:col-span-7 divide-y divide-[#DEDAD0]">
            {STEPS.map((step, index) => (
              <Reveal key={step.num} delay={index * 100}>
                <div
                  className={`flex items-start gap-6 sm:gap-10 ${
                    index === 0 ? 'pb-7' : 'py-7'
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-[#EF2929] pt-1 shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold uppercase text-lg text-[#0C1018] tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-[#4A5568] text-sm mt-1.5 leading-relaxed max-w-xl">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
