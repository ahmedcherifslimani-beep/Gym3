import { useMemo } from 'react';
import { Apple, Calculator, Info } from 'lucide-react';
import { calculateNutrition, ACTIVITY_LEVELS } from '../engine/nutrition.js';
import { MEAL_SUGGESTIONS } from '../data/foodDatabase.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const INITIAL = { age: 25, sex: 'male', heightCm: 175, weightKg: 75, activity: 1.55, goal: 'maintain', proteinPerKg: 1.6 };

export default function NutritionCalculator() {
  const [profile, setProfile] = useLocalStorage('gym-guide-nutrition-profile', INITIAL);
  const results = useMemo(() => calculateNutrition(profile), [profile]);

  function update(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  return (
    <section className="page-section">
      <div className="page-heading"><div><p className="eyebrow">ENERGY + PROTEIN</p><h1>Nutrition basics</h1><p className="muted">Estimate daily energy and protein needs, then explore everyday meal ideas.</p></div><div className="heading-icon"><Apple size={22} /></div></div>

      <div className="nutrition-layout">
        <div className="panel nutrition-form-panel">
          <div className="section-title"><Calculator size={17} /><h2>Your details</h2></div>
          <div className="settings-grid">
            <label className="field"><span>Age (years)</span><input type="number" min="18" max="100" value={profile.age} onChange={(event) => update('age', event.target.value)} /></label>
            <label className="field"><span>Equation setting</span><select value={profile.sex} onChange={(event) => update('sex', event.target.value)}><option value="male">Male equation</option><option value="female">Female equation</option></select></label>
            <label className="field"><span>Height (cm)</span><input type="number" min="100" max="250" value={profile.heightCm} onChange={(event) => update('heightCm', event.target.value)} /></label>
            <label className="field"><span>Weight (kg)</span><input type="number" min="30" max="350" step="0.1" value={profile.weightKg} onChange={(event) => update('weightKg', event.target.value)} /></label>
            <label className="field field-wide"><span>Activity level</span><select value={profile.activity} onChange={(event) => update('activity', Number(event.target.value))}>{ACTIVITY_LEVELS.map((level) => <option key={level.value} value={level.value}>{level.label}</option>)}</select></label>
            <label className="field"><span>Goal</span><select value={profile.goal} onChange={(event) => update('goal', event.target.value)}><option value="maintain">Maintain weight</option><option value="loss">Gradual weight loss</option><option value="gain">Gradual weight gain</option></select></label>
            <label className="field"><span>Protein target (g/kg)</span><select value={profile.proteinPerKg} onChange={(event) => update('proteinPerKg', Number(event.target.value))}><option value="1.4">1.4 g/kg</option><option value="1.6">1.6 g/kg</option><option value="1.8">1.8 g/kg</option><option value="2">2.0 g/kg</option></select></label>
          </div>
          <div className="formula-note"><Info size={15} /><span>Mifflin–St Jeor estimates resting energy expenditure. An activity multiplier estimates maintenance calories; both are approximations.</span></div>
        </div>

        <div className="nutrition-results">
          {results ? (
            <div className="panel results-panel">
              <p className="eyebrow">ESTIMATED DAILY TARGETS</p>
              <div className="calorie-result"><span>Daily calories</span><strong>{results.calories.toLocaleString()}</strong><small>kcal / day</small></div>
              <div className="result-metrics">
                <div><span>Resting energy</span><strong>{results.bmr.toLocaleString()} kcal</strong></div>
                <div><span>Estimated maintenance</span><strong>{results.maintenance.toLocaleString()} kcal</strong></div>
                <div><span>Protein target</span><strong>{results.protein} g</strong></div>
              </div>
              <p className="muted tiny">Protein reference range at 1.4–2.0 g/kg: {results.proteinRange[0]}–{results.proteinRange[1]} g/day.</p>
              <p className="tiny muted">Goal adjustment used: {profile.goal === 'loss' ? '−300 kcal/day' : profile.goal === 'gain' ? '+250 kcal/day' : 'no adjustment'} from estimated maintenance.</p>
            </div>
          ) : (
            <div className="panel empty-state"><Calculator size={28} /><strong>Check your details</strong><span>Enter an adult age, height and weight in the supported ranges.</span></div>
          )}
          <div className="small-note"><strong>Not a measured metabolic rate.</strong> Individual energy needs vary. Use body-weight trends over several weeks and adjust cautiously rather than treating the estimate as exact.</div>
        </div>
      </div>

      <div className="meal-section">
        <div className="section-heading-row"><div><p className="eyebrow">EVERYDAY FOOD IDEAS</p><h2>Simple meal suggestions</h2></div><span className="count-pill">Approximate portions</span></div>
        <div className="meal-grid">
          {MEAL_SUGGESTIONS.map((meal) => (
            <article className="panel meal-card" key={meal.meal}>
              <h3>{meal.meal}</h3>
              {meal.options.map((option) => (
                <div className="meal-option" key={option.name}>
                  <strong>{option.name}</strong>
                  <div><span>{option.kcal} kcal</span><span>{option.protein} g protein</span></div>
                  <p>{option.note}</p>
                </div>
              ))}
            </article>
          ))}
        </div>
        <p className="disclaimer-inline">Nutrition values are approximate examples, not laboratory analyses. Portion size, cooking method and product brand can change the actual totals. This calculator is not intended for minors, pregnancy, eating disorders or clinical nutrition management.</p>
      </div>
    </section>
  );
}
