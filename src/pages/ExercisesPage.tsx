import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EXERCISES } from '../data/exercises';
import { Reveal } from '../components/common/Reveal';
import { ExerciseCard } from '../components/exercises/ExerciseCard';
import { ExerciseFilters } from '../components/exercises/ExerciseFilters';

export const ExercisesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [difficulty, setDifficulty] = useState('All');
  const [equipment, setEquipment] = useState('All');

  const filteredExercises = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EXERCISES.filter((ex) => {
      if (category !== 'All' && ex.category !== category) return false;
      if (difficulty !== 'All' && ex.difficulty !== difficulty) return false;
      if (equipment !== 'All' && ex.equipment !== equipment) return false;
      if (q) {
        const hay = `${ex.name} ${ex.category} ${ex.targetMuscle} ${ex.equipment} ${ex.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, difficulty, equipment]);

  return (
    <div>
      <ExerciseFilters
        search={search}
        category={category}
        difficulty={difficulty}
        equipment={equipment}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onDifficultyChange={setDifficulty}
        onEquipmentChange={setEquipment}
      />

      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7891] mt-5 mb-4">
        {filteredExercises.length}{' '}
        {filteredExercises.length === 1 ? 'EXERCISE' : 'EXERCISES'}
      </p>

      {filteredExercises.length === 0 ? (
        <div className="card-surface p-12 text-center">
          <p className="font-display font-bold uppercase text-lg text-white">
            NO EXERCISES MATCH YOUR FILTERS
          </p>
          <p className="text-sm text-[#A5AEC0] mt-1">
            Try clearing your search query or selecting a broader filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All');
              setDifficulty('All');
              setEquipment('All');
            }}
            className="btn-dark-outline px-4 py-2 mt-5"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredExercises.map((ex, idx) => (
            <Reveal key={ex.id} delay={(idx % 4) * 55}>
              <ExerciseCard exercise={ex} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
};
