import { useState } from 'react';
import { CalendarDays, RefreshCw, Sparkles, Clock3, Dumbbell } from 'lucide-react';
import { generateWeeklyPlan } from '../engine/planGenerator.js';
import { MUSCLE_LABELS } from '../data/muscles.js';

const DEFAULTS = { days: 3, equipment: 'Full gym', goal: 'hypertrophy', experience: 'Beginner' };

export default function WeeklyPlanner({ savedPlan, onSavePlan }) {
  const [settings, setSettings] = useState(savedPlan?.settings || DEFAULTS);
  const [plan, setPlan] = useState(savedPlan || null);

  function update(field, value) {
    setSettings((current) => ({ ...current, [field]: value }));
  }

  function buildPlan() {
    const nextPlan = generateWeeklyPlan(settings);
    setPlan(nextPlan);
    onSavePlan(nextPlan);
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div><p className="eyebrow">YOUR TRAINING WEEK</p><h1>Weekly planner</h1><p className="muted">A practical starting template based on your schedule and equipment.</p></div>
        <div className="heading-icon"><CalendarDays size={22} /></div>
      </div>

      <div className="panel planner-settings">
        <div className="section-title"><Sparkles size={17} /><h2>Build your plan</h2></div>
        <div className="settings-grid">
          <label className="field"><span>Training days</span><select value={settings.days} onChange={(event) => update('days', Number(event.target.value))}>{[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} days per week</option>)}</select></label>
          <label className="field"><span>Available equipment</span><select value={settings.equipment} onChange={(event) => update('equipment', event.target.value)}><option>Bodyweight</option><option>Dumbbells</option><option>Full gym</option></select></label>
          <label className="field"><span>Primary goal</span><select value={settings.goal} onChange={(event) => update('goal', event.target.value)}><option value="hypertrophy">Hypertrophy — muscle size</option><option value="strength">Strength</option><option value="fitness">General fitness</option></select></label>
          <label className="field"><span>Experience</span><select value={settings.experience} onChange={(event) => update('experience', event.target.value)}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        </div>
        <button className="primary-button" onClick={buildPlan}><Sparkles size={16} /> Generate weekly plan</button>
      </div>

      {plan ? (
        <div className="plan-result">
          <div className="plan-summary-row">
            <div><p className="eyebrow">GENERATED TEMPLATE</p><h2>{plan.settings.days}-day {plan.settings.goal === 'hypertrophy' ? 'hypertrophy' : plan.settings.goal} plan</h2><p className="muted small">{plan.settings.experience} · {plan.settings.equipment}</p></div>
            <button className="secondary-button" onClick={buildPlan}><RefreshCw size={15} /> Regenerate</button>
          </div>
          <div className="workout-grid">
            {plan.workouts.map((workout, index) => (
              <article className="workout-card" key={`${workout.name}-${index}`}>
                <div className="workout-card-head"><div><span className="day-index">DAY {index + 1}</span><h3>{workout.name}</h3><p>{workout.focus}</p></div><span className="workout-count">{workout.exercises.length} moves</span></div>
                <div className="workout-exercises">
                  {workout.exercises.map((exercise) => (
                    <div className="workout-exercise" key={exercise.id}>
                      <div className="workout-exercise-main"><strong>{exercise.name}</strong><span>{MUSCLE_LABELS[exercise.targetMuscle] || exercise.targetMuscle}</span></div>
                      <div className="workout-prescription"><b>{exercise.prescription.sets} × {exercise.prescription.reps}</b><small><Clock3 size={12} /> {exercise.prescription.rest}</small></div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="panel volume-panel"><div className="section-title"><Dumbbell size={17} /><h3>Volume and progression note</h3></div><p>{plan.volumeTarget}</p><div className="weekly-set-chips">{Object.entries(plan.weeklyDirectSets || {}).map(([muscle, sets]) => <span key={muscle}>{MUSCLE_LABELS[muscle] || muscle}: <b>{sets} sets</b></span>)}</div><p className="muted small">These are direct sets assigned to each listed primary target; they do not fully count indirect work from compound exercises. {plan.note}</p></div>
        </div>
      ) : (
        <div className="empty-state planner-empty"><CalendarDays size={32} /><strong>Your weekly plan will appear here</strong><span>Choose your settings and generate a plan to get started.</span></div>
      )}
      <p className="disclaimer-inline">The generated plan is educational, not individualized medical or rehabilitation advice. Adjust it for pain, injuries, recovery and clinician guidance.</p>
    </section>
  );
}
