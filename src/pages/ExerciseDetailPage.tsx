import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/common/Reveal';
import { EXERCISES } from '../data/exercises';

export const ExerciseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const exercise = EXERCISES.find((e) => e.id === id);

  if (!exercise) {
    return (
      <div className="card-surface p-10 text-center">
        <h1 className="font-display font-extrabold uppercase text-2xl text-white">
          EXERCISE NOT FOUND
        </h1>
        <p className="text-sm text-[#A5AEC0] mt-2">
          The requested movement could not be found in the library.
        </p>
        <Link to="/exercises" className="btn-fire px-5 py-2.5 mt-5">
          BACK TO LIBRARY
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/exercises"
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5AEC0] hover:text-white transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>LIBRARY</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 mt-6 items-start">
        {/* Left Image */}
        <Reveal variant="left" className="md:col-span-5 lg:col-span-6">
          <div className="relative aspect-square max-h-[480px] w-full card-surface overflow-hidden bg-[#0C1018]">
            <img
              src={exercise.imageUrl}
              alt={exercise.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/35" />
            <span className="absolute top-4 left-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF8A24]">
              {exercise.category}
            </span>
          </div>
        </Reveal>

        {/* Right Details */}
        <Reveal variant="right" delay={80} className="md:col-span-7 lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF8A24]">
            {exercise.category} · {exercise.difficulty}
          </p>
          <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white mt-2">
            {exercise.name}
          </h1>
          <p className="text-sm text-[#A5AEC0] mt-3 leading-relaxed">
            {exercise.description}
          </p>

          <dl className="mt-6 divide-y divide-[#252B3B] border-y border-[#252B3B] text-sm">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
                TARGET MUSCLE
              </dt>
              <dd className="text-white font-medium text-right">
                {exercise.targetMuscle}
              </dd>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
                SECONDARY MUSCLES
              </dt>
              <dd className="text-white font-medium text-right">
                {exercise.secondaryMuscles.join(', ')}
              </dd>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
                EQUIPMENT
              </dt>
              <dd className="text-white font-medium text-right">
                {exercise.equipment}
              </dd>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7891]">
                RECOMMENDED
              </dt>
              <dd className="text-white font-medium text-right">
                {exercise.recommendedSets} sets × {exercise.recommendedReps}
              </dd>
            </div>
          </dl>

          <div className="mt-7">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24] mb-4">
              INSTRUCTIONS
            </h2>
            <ol className="space-y-3">
              {exercise.instructions.map((step, index) => (
                <li key={step} className="flex items-start gap-3.5 text-sm">
                  <span className="font-mono text-xs font-bold text-[#EF2929] pt-0.5 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[#D1D6E2] leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(`/plans/new?exerciseId=${exercise.id}`)}
              className="btn-fire px-5 py-3"
            >
              <span>USE IN A PLAN</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="px-3.5 py-1.5 rounded-full border border-[#FF6B25]/40 bg-[#FF6B25]/10 text-[#FF8A24] text-xs font-medium">
              {exercise.equipment}
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
