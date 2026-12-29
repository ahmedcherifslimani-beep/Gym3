import assert from 'node:assert/strict';
import { EXERCISES } from '../src/data/exercises.js';
import { generateWeeklyPlan } from '../src/engine/planGenerator.js';
import { calculateNutrition } from '../src/engine/nutrition.js';

assert.ok(EXERCISES.length >= 40, 'Exercise library should contain at least 40 exercises');
for (const exercise of EXERCISES) {
  assert.ok(exercise.id && exercise.name, `Exercise identity missing: ${exercise.id}`);
  assert.ok(exercise.muscles.primary.length, `Primary muscle missing: ${exercise.id}`);
  assert.ok(exercise.technique.length, `Technique cues missing: ${exercise.id}`);
  assert.ok(exercise.science.note, `Science note missing: ${exercise.id}`);
  assert.ok(exercise.progression, `Progression note missing: ${exercise.id}`);
}

for (const equipment of ['Bodyweight', 'Dumbbells', 'Full gym']) {
  for (const days of [2, 3, 4, 5]) {
    for (const goal of ['hypertrophy', 'strength', 'fitness']) {
      const plan = generateWeeklyPlan({ days, equipment, goal, experience: 'Intermediate' });
      assert.equal(plan.workouts.length, days, `${days}-day plan did not return ${days} workouts`);
      assert.ok(plan.workouts.every((workout) => workout.exercises.length > 0), 'Every session should contain exercises');
      assert.ok(Object.keys(plan.weeklyDirectSets).length > 0, 'Plan should include direct weekly set accounting');
    }
  }
}

const nutrition = calculateNutrition({ age: 30, sex: 'male', heightCm: 180, weightKg: 80, activity: 1.55, goal: 'maintain', proteinPerKg: 1.6 });
assert.equal(nutrition.bmr, 1780);
assert.equal(nutrition.protein, 128);
assert.equal(calculateNutrition({ age: 15, sex: 'male', heightCm: 170, weightKg: 60, activity: 1.2, goal: 'maintain' }), null);

console.log(`Smoke tests passed: ${EXERCISES.length} exercises, 36 plan configurations, nutrition calculations.`);
