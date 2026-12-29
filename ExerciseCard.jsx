import { useState } from 'react';
import { ChevronDown, ChevronUp, Dumbbell, Info, TrendingUp } from 'lucide-react';
import { MUSCLE_LABELS } from '../data/muscles.js';

export default function ExerciseCard({ exercise, goal = 'hypertrophy' }) {
  const [expanded, setExpanded] = useState(false);
  const prescription = exercise.prescription?.[goal] || exercise.prescription?.hypertrophy;
  const primaryLabels = exercise.muscles.primary.map((id) => MUSCLE_LABELS[id] || id).join(', ');

  return (
    <article className="exercise-card">
      <div className="exercise-topline">
        <span className="category-pill">{exercise.category}</span>
        <span className="equipment-label"><Dumbbell size={13} /> {exercise.equipment}</span>
      </div>
      <div className="exercise-title-row">
        <div>
          <h3>{exercise.name}</h3>
          <p className="muted small">Primary: {primaryLabels}</p>
        </div>
        <span className="difficulty-tag">{exercise.difficulty}</span>
      </div>
      <div className="prescription-strip">
        <div><span>SETS</span><strong>{prescription.sets}</strong></div>
        <div><span>REPS</span><strong>{prescription.reps}</strong></div>
        <div><span>GOAL</span><strong>{goal === 'hypertrophy' ? 'Size' : goal === 'strength' ? 'Strength' : 'Fitness'}</strong></div>
      </div>
      <button className="expand-button" onClick={() => setExpanded((current) => !current)} aria-expanded={expanded}>
        {expanded ? 'Hide exercise details' : 'Technique, progression & science'}
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {expanded && (
        <div className="exercise-details">
          <div className="detail-section">
            <h4>Technique cues</h4>
            <ol>{exercise.technique.map((cue, index) => <li key={index}>{cue}</li>)}</ol>
          </div>
          <div className="detail-section progression-note">
            <h4><TrendingUp size={15} /> Progressive overload</h4>
            <p>{exercise.progression}</p>
          </div>
          <div className="detail-section science-note">
            <h4><Info size={15} /> Science note</h4>
            <p>{exercise.science.note}</p>
            <span className="evidence-tag">Evidence: {exercise.science.evidenceLevel}</span>
          </div>
        </div>
      )}
    </article>
  );
}
