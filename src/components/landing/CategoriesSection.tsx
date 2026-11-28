import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../common/SectionLabel';
import { Reveal } from '../common/Reveal';

const TOP_LARGE = {
  title: 'STRENGTH TRAINING',
  categoryParam: 'Chest',
  image:
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
};

const TOP_RIGHT = [
  {
    title: 'CARDIO',
    categoryParam: 'Cardio',
    image:
      'https://images.unsplash.com/photo-1758922769578-68c5ba000d87?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'FLEXIBILITY',
    categoryParam: 'Core',
    image:
      'https://images.unsplash.com/photo-1651786039465-d0580bb22ab7?auto=format&fit=crop&w=900&q=80',
  },
];

const BOTTOM_ROW = [
  {
    title: 'CORE',
    categoryParam: 'Core',
    image:
      'https://images.unsplash.com/photo-1591258370814-01609b341790?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'ENDURANCE',
    categoryParam: 'Cardio',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'FULL BODY',
    categoryParam: 'Full Body',
    image:
      'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=80',
  },
];

interface CategoryTileProps {
  title: string;
  image: string;
  to: string;
  className?: string;
}

const CategoryTile: React.FC<CategoryTileProps> = ({
  title,
  image,
  to,
  className = '',
}) => (
  <Link
    to={to}
    className={`relative overflow-hidden border border-[#252B3B] group block bg-[#0C1018] ${className}`}
  >
    <img
      src={image}
      alt={title}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1018]/90 via-[#0C1018]/25 to-transparent" />
    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
      <h3 className="font-display font-black uppercase text-lg sm:text-xl text-white tracking-tight">
        {title}
      </h3>
      <span className="w-7 h-7 border border-[#FF6B25]/70 bg-[#0C1018]/70 flex items-center justify-center text-[#FF8A24] group-hover:bg-[#FF6B25] group-hover:text-[#0C1018] transition-colors shrink-0">
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </Link>
);

export const CategoriesSection: React.FC = () => {
  return (
    <section
      id="categories"
      className="bg-[#0C1018] py-24 border-t border-[#252B3B]/60"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <SectionLabel text="TRAINING CATEGORIES" />
              <h2 className="font-editorial font-black uppercase text-4xl sm:text-5xl text-white">
                EXPLORE YOUR
                <br />
                <span className="text-gradient-fire">TRAINING</span>
              </h2>
            </div>

            <Link
              to="/exercises"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8A24] hover:text-white transition-colors"
            >
              <span>VIEW THE FULL LIBRARY</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Reveal delay={60} className="lg:col-span-2">
            <CategoryTile
              title={TOP_LARGE.title}
              image={TOP_LARGE.image}
              to={`/exercises?category=${encodeURIComponent(TOP_LARGE.categoryParam)}`}
              className="h-[320px] lg:h-[440px]"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {TOP_RIGHT.map((item, idx) => (
              <Reveal key={item.title} delay={140 + idx * 90}>
                <CategoryTile
                  title={item.title}
                  image={item.image}
                  to={`/exercises?category=${encodeURIComponent(item.categoryParam)}`}
                  className="h-[212px]"
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          {BOTTOM_ROW.map((item, idx) => (
            <Reveal key={item.title} delay={80 + idx * 90}>
              <CategoryTile
                title={item.title}
                image={item.image}
                to={`/exercises?category=${encodeURIComponent(item.categoryParam)}`}
                className="h-[212px]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
