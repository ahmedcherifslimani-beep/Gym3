import { useMemo, useState } from 'react';
import { Activity, CalendarCheck, Plus, Trash2, TrendingUp } from 'lucide-react';
import { EXERCISES } from '../data/exercises.js';

const today = () => new Date().toISOString().slice(0, 10);

export default function ProgressTracker({ logs, onAddLog, onDeleteLog }) {
  const [form, setForm] = useState({ exerciseId: EXERCISES[0].id, date: today(), sets: 3, reps: 10, weight: 0, note: '' });
  const selectedExercise = EXERCISES.find((exercise) => exercise.id === form.exerciseId);

  const stats = useMemo(() => {
    const sessions = new Set(logs.map((log) => log.date)).size;
    const totalSets = logs.reduce((sum, log) => sum + Number(log.sets || 0), 0);
    const weightedVolume = logs.reduce((sum, log) => sum + Number(log.sets || 0) * Number(log.reps || 0) * Number(log.weight || 0), 0);
    return { sessions, totalSets, weightedVolume };
  }, [logs]);

  function submit(event) {
    event.preventDefault();
    if (!form.exerciseId || Number(form.sets) < 1 || Number(form.reps) < 1) return;
    onAddLog({
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      ...form,
      sets: Number(form.sets), reps: Number(form.reps), weight: Number(form.weight || 0),
      exerciseName: selectedExercise?.name || 'Exercise',
      createdAt: new Date().toISOString()
    });
    setForm((current) => ({ ...current, sets: 3, reps: 10, weight: 0, note: '' }));
  }

  return (
    <section className="page-section">
      <div className="page-heading"><div><p className="eyebrow">CONSISTENCY OVER TIME</p><h1>Progress tracker</h1><p className="muted">Log your working sets, reps and load. Your entries stay in this browser.</p></div><div className="heading-icon"><Activity size={22} /></div></div>

      <div className="stats-grid">
        <div className="stat-card"><CalendarCheck size={18} /><span>Training days logged</span><strong>{stats.sessions}</strong></div>
        <div className="stat-card"><DumbbellIcon /><span>Total working sets</span><strong>{stats.totalSets}</strong></div>
        <div className="stat-card"><TrendingUp size={18} /><span>Load × reps × sets</span><strong>{Math.round(stats.weightedVolume).toLocaleString()}</strong><small>kg-reps, where weight was entered</small></div>
      </div>

      <div className="panel log-panel">
        <div className="section-title"><Plus size={17} /><h2>Log a workout</h2></div>
        <form onSubmit={submit} className="log-form">
          <label className="field field-wide"><span>Exercise</span><select value={form.exerciseId} onChange={(event) => setForm({ ...form, exerciseId: event.target.value })}>{EXERCISES.map((exercise) => <option value={exercise.id} key={exercise.id}>{exercise.name}</option>)}</select></label>
          <label className="field"><span>Date</span><input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} required /></label>
          <label className="field"><span>Sets</span><input type="number" min="1" max="20" value={form.sets} onChange={(event) => setForm({ ...form, sets: event.target.value })} required /></label>
          <label className="field"><span>Reps per set</span><input type="number" min="1" max="100" value={form.reps} onChange={(event) => setForm({ ...form, reps: event.target.value })} required /></label>
          <label className="field"><span>Weight (kg)</span><input type="number" min="0" max="1000" step="0.5" value={form.weight} onChange={(event) => setForm({ ...form, weight: event.target.value })} /></label>
          <label className="field field-wide"><span>Notes (optional)</span><input type="text" maxLength="120" placeholder="e.g. 2 reps in reserve, felt controlled" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} /></label>
          <button className="primary-button" type="submit"><Plus size={16} /> Save entry</button>
        </form>
      </div>

      <div className="panel history-panel">
        <div className="section-title"><Activity size={17} /><h2>Training history</h2><span className="count-pill">{logs.length} entries</span></div>
        {logs.length ? (
          <div className="log-list">
            {[...logs].sort((a, b) => `${b.date}-${b.createdAt}`.localeCompare(`${a.date}-${a.createdAt}`)).map((log) => (
              <div className="log-row" key={log.id}>
                <div className="log-date">{new Date(`${log.date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                <div className="log-exercise"><strong>{log.exerciseName}</strong><span>{log.sets} sets × {log.reps} reps{Number(log.weight) > 0 ? ` · ${log.weight} kg` : ''}</span>{log.note && <small>{log.note}</small>}</div>
                <button className="icon-button danger-button" onClick={() => onDeleteLog(log.id)} title="Delete entry"><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        ) : <div className="empty-inline">No entries yet. Log your first working sets above.</div>}
      </div>
      <p className="disclaimer-inline">Your data is saved in browser storage. Clearing browser data or switching devices may remove or hide these entries; export/backup is a future enhancement.</p>
    </section>
  );
}

function DumbbellIcon() {
  return <Activity size={18} />;
}
