import React from 'react';
import { Search } from 'lucide-react';
import { DifficultyLevel, EquipmentType, ExerciseCategory } from '../../types';

interface ExerciseFiltersProps {
  search: string;
  category: string;
  difficulty: string;
  equipment: string;
  onSearchChange: (val: string) => void;
  onCategoryChange: (val: string) => void;
  onDifficultyChange: (val: string) => void;
  onEquipmentChange: (val: string) => void;
}

const CATEGORIES: ExerciseCategory[] = [
  'Chest',
  'Back',
  'Shoulders',
  'Arms',
  'Legs',
  'Core',
  'Cardio',
  'Full Body',
];

const DIFFICULTIES: DifficultyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

const EQUIPMENTS: EquipmentType[] = [
  'Barbell',
  'Dumbbells',
  'Bodyweight',
  'Machine',
  'Kettlebell',
  'Pull-up Bar',
  'Jump Rope',
];

export const ExerciseFilters: React.FC<ExerciseFiltersProps> = ({
  search,
  category,
  difficulty,
  equipment,
  onSearchChange,
  onCategoryChange,
  onDifficultyChange,
  onEquipmentChange,
}) => {
  return (
    <div className="card-surface p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
      <div className="relative lg:col-span-5">
        <Search className="w-4 h-4 text-[#6E7891] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search exercises..."
          className="input-dark pl-10"
        />
      </div>

      <div className="lg:col-span-2">
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="input-dark"
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-2">
        <select
          value={difficulty}
          onChange={(e) => onDifficultyChange(e.target.value)}
          className="input-dark"
          aria-label="Filter by difficulty"
        >
          <option value="All">All difficulties</option>
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="lg:col-span-3">
        <select
          value={equipment}
          onChange={(e) => onEquipmentChange(e.target.value)}
          className="input-dark"
          aria-label="Filter by equipment"
        >
          <option value="All">All equipment</option>
          {EQUIPMENTS.map((eq) => (
            <option key={eq} value={eq}>
              {eq}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
