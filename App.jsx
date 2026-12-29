import { useState } from 'react';
import { Activity, Apple, BookOpen, CalendarDays, Dumbbell, Menu, ShieldCheck, X } from 'lucide-react';
import BodyMap from './components/BodyMap.jsx';
import ExerciseLibrary from './components/ExerciseLibrary.jsx';
import WeeklyPlanner from './components/WeeklyPlanner.jsx';
import ProgressTracker from './components/ProgressTracker.jsx';
import NutritionCalculator from './components/NutritionCalculator.jsx';
import ScienceReferences from './components/ScienceReferences.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';

const NAV_ITEMS = [
  { id: 'library', label: 'Explore', icon: Dumbbell },
  { id: 'planner', label: 'Planner', icon: CalendarDays },
  { id: 'progress', label: 'Progress', icon: Activity },
  { id: 'nutrition', label: 'Nutrition', icon: Apple },
  { id: 'science', label: 'Science', icon: BookOpen }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('library');
  const [selectedMuscle, setSelectedMuscle] = useLocalStorage('gym-guide-selected-muscle', 'chest');
  const [goal, setGoal] = useLocalStorage('gym-guide-training-goal', 'hypertrophy');
  const [logs, setLogs] = useLocalStorage('gym-guide-training-logs', []);
  const [savedPlan, setSavedPlan] = useLocalStorage('gym-guide-weekly-plan', null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function addLog(entry) {
    setLogs((current) => [entry, ...current]);
  }

  function deleteLog(id) {
    setLogs((current) => current.filter((log) => log.id !== id));
  }

  function navigate(tab) {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); navigate('library'); }}>
          <span className="brand-mark"><Dumbbell size={21} /></span>
          <span><strong>GYM GUIDE</strong><small>TRAIN WITH A PLAN</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => navigate(id)}><Icon size={16} />{label}</button>)}
        </nav>
        <div className="topbar-right"><span className="free-indicator"><span></span> FREE & LOCAL</span><button className="mobile-menu-button" onClick={() => setMobileMenuOpen((current) => !current)} aria-label="Toggle navigation">{mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
      </header>

      {mobileMenuOpen && <nav className="mobile-nav">{NAV_ITEMS.map(({ id, label, icon: Icon }) => <button key={id} className={activeTab === id ? 'active' : ''} onClick={() => navigate(id)}><Icon size={17} />{label}</button>)}</nav>}

      <main className="main-content">
        {activeTab === 'library' && (
          <>
            <section className="welcome-row">
              <div><p className="eyebrow">YOUR TRAINING COMPANION</p><h1>Know your body.<br /><em>Train with purpose.</em></h1><p>Explore muscles, learn movement technique and build a routine that fits your life.</p></div>
              <div className="goal-selector"><span>LIBRARY PRESCRIPTION</span><select value={goal} onChange={(event) => setGoal(event.target.value)} aria-label="Exercise prescription goal"><option value="hypertrophy">Muscle growth</option><option value="strength">Strength</option><option value="fitness">General fitness</option></select></div>
            </section>
            <div className="explore-layout">
              <BodyMap selectedMuscle={selectedMuscle} onSelect={setSelectedMuscle} />
              <ExerciseLibrary muscle={selectedMuscle} goal={goal} />
            </div>
          </>
        )}
        {activeTab === 'planner' && <WeeklyPlanner savedPlan={savedPlan} onSavePlan={setSavedPlan} />}
        {activeTab === 'progress' && <ProgressTracker logs={logs} onAddLog={addLog} onDeleteLog={deleteLog} />}
        {activeTab === 'nutrition' && <NutritionCalculator />}
        {activeTab === 'science' && <ScienceReferences />}
      </main>

      <footer className="app-footer">
        <div className="footer-brand"><span className="brand-mark"><Dumbbell size={17} /></span><strong>GYM GUIDE</strong></div>
        <span><ShieldCheck size={14} /> Educational information, not medical advice.</span>
        <span>Made to run free in your browser.</span>
      </footer>
    </div>
  );
}
