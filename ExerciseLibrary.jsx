import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { exercisesForMuscle, equipmentAllowed } from '../data/exercises.js';
import { MUSCLE_LABELS } from '../data/muscles.js';
import ExerciseCard from './ExerciseCard.jsx';

const FILTERS = ['All', 'Bodyweight', 'Dumbbells', 'Full gym'];

export default function ExerciseLibrary({ muscle, goal }) {
  const [equipment, setEquipment] = useState('All');
  const [query, setQuery] = useState('');

  const exercises = useMemo(() => {
    return exercisesForMuscle(muscle, 'Full gym')
      .filter((item) => equipment === 'All' || equipmentAllowed(item.equipment, equipment))
      .filter((item) => `${item.name} ${item.category} ${item.equipment}`.toLowerCase().includes(query.toLowerCase()));
  }, [muscle, equipment, query]);

  const grouped = useMemo(() => {
    const groups = ['Bodyweight', 'Dumbbells', 'Full gym'];
    return groups.map((group) => ({
      name: group,
      items: exercises.filter((item) => item.equipment === group)
    })).filter((group) => group.items.length > 0);
  }, [exercises]);

  return (
    <section className="library-section">
      <div className="library-heading">
        <div>
          <p className="eyebrow">EXERCISE LIBRARY</p>
          <h2>{MUSCLE_LABELS[muscle] || 'Muscle'} exercises</h2>
          <p className="muted">Choose a movement and open its cues, progression and rationale.</p>
        </div>
        <span className="count-pill">{exercises.length} exercises</span>
      </div>

      <div className="library-controls">
        <div className="search-box">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search exercises..." aria-label="Search exercises" />
        </div>
        <div className="filter-caption"><SlidersHorizontal size={14} /> Equipment</div>
      </div>
      <div className="filter-row" role="group" aria-label="Equipment filter">
        {FILTERS.map((filter) => <button key={filter} className={equipment === filter ? 'active' : ''} onClick={() => setEquipment(filter)}>{filter}</button>)}
      </div>

      {grouped.length ? grouped.map((group) => (
        <div className="equipment-group" key={group.name}>
          <div className="group-heading"><h3>{group.name}</h3><span>{group.items.length} movements</span></div>
          <div className="exercise-list">
            {group.items.map((exercise) => <ExerciseCard key={exercise.id} exercise={exercise} goal={goal} />)}
          </div>
        </div>
      )) : (
        <div className="empty-state"><Search size={26} /><strong>No matching exercises</strong><span>Try another search term or equipment filter.</span></div>
      )}
    </section>
  );
}
