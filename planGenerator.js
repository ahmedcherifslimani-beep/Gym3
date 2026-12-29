import { EXERCISES, equipmentAllowed } from '../data/exercises.js';

const SPLITS = {
  2: [
    { name: 'Full Body A', focus: 'Full body', muscles: ['chest', 'back', 'quads', 'hamstrings', 'shoulders', 'abs'] },
    { name: 'Full Body B', focus: 'Full body', muscles: ['chest', 'back', 'quads', 'glutes', 'shoulders', 'biceps', 'triceps'] }
  ],
  3: [
    { name: 'Full Body A', focus: 'Push + legs', muscles: ['chest', 'back', 'quads', 'hamstrings', 'shoulders', 'abs'] },
    { name: 'Full Body B', focus: 'Pull + posterior chain', muscles: ['chest', 'back', 'quads', 'glutes', 'biceps', 'triceps', 'calves'] },
    { name: 'Full Body C', focus: 'Full body', muscles: ['chest', 'back', 'hamstrings', 'glutes', 'shoulders', 'calves', 'abs'] }
  ],
  4: [
    { name: 'Upper A', focus: 'Upper body', muscles: ['chest', 'back', 'shoulders', 'biceps', 'triceps'] },
    { name: 'Lower A', focus: 'Lower body', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'abs'] },
    { name: 'Upper B', focus: 'Upper body', muscles: ['chest', 'lats', 'back', 'shoulders', 'biceps', 'triceps'] },
    { name: 'Lower B', focus: 'Lower body', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'lowerback'] }
  ],
  5: [
    { name: 'Push', focus: 'Chest, shoulders and triceps', muscles: ['chest', 'shoulders', 'triceps'] },
    { name: 'Pull', focus: 'Back and biceps', muscles: ['back', 'lats', 'traps', 'biceps', 'forearms'] },
    { name: 'Legs', focus: 'Quadriceps, hamstrings and glutes', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'abs'] },
    { name: 'Upper', focus: 'Upper-body volume', muscles: ['chest', 'back', 'shoulders', 'biceps', 'triceps'] },
    { name: 'Lower + Core', focus: 'Lower body and trunk', muscles: ['quads', 'hamstrings', 'glutes', 'calves', 'obliques'] }
  ]
};

function prescriptionFor(exercise, goal, experience) {
  const compound = exercise.category === 'Compound';
  if (goal === 'strength') {
    return {
      sets: experience === 'Beginner' ? (compound ? 3 : 2) : (compound ? 4 : 3),
      reps: compound ? '4–6' : '8–12',
      rest: compound ? '2–3 min' : '60–120 sec'
    };
  }
  if (goal === 'hypertrophy') {
    const sets = experience === 'Beginner'
      ? (compound ? 3 : 2)
      : experience === 'Intermediate'
        ? (compound ? 4 : 3)
        : (compound ? 5 : 4);
    if (exercise.category === 'Isometric') return { sets: experience === 'Beginner' ? 2 : 3, reps: '20–45 sec', rest: '45–90 sec' };
    if (exercise.category === 'Control') return { sets: 2, reps: '8–12 / side', rest: '45–90 sec' };
    return { sets, reps: compound ? '6–12' : '10–20', rest: compound ? '2–3 min' : '60–120 sec' };
  }
  if (exercise.category === 'Isometric') return { sets: 2, reps: '20–45 sec', rest: '45–90 sec' };
  if (exercise.category === 'Control') return { sets: 2, reps: '8–12 / side', rest: '45–90 sec' };
  return { sets: experience === 'Beginner' ? 2 : 3, reps: '8–15', rest: '60–120 sec' };
}

function candidatesFor(muscle, equipment) {
  return EXERCISES.filter((exercise) =>
    exercise.muscles.primary.includes(muscle) &&
    equipmentAllowed(exercise.equipment, equipment)
  );
}

export function generateWeeklyPlan({ days = 3, equipment = 'Full gym', goal = 'hypertrophy', experience = 'Beginner' }) {
  const schedule = SPLITS[Math.min(5, Math.max(2, Number(days)))] || SPLITS[3];
  const usedPerMuscle = {};
  const workouts = schedule.map((session, sessionIndex) => {
    const seenInSession = new Set();
    const exercises = [];

    for (const muscle of session.muscles) {
      const pool = candidatesFor(muscle, equipment);
      if (!pool.length) continue;
      const used = usedPerMuscle[muscle] || [];
      const available = pool.filter((item) => !seenInSession.has(item.id));
      const untried = available.filter((item) => !used.includes(item.id));
      const chosen = (untried.length ? untried : available)[sessionIndex % Math.max(1, (untried.length ? untried : available).length)];
      if (!chosen) continue;
      seenInSession.add(chosen.id);
      usedPerMuscle[muscle] = [...used, chosen.id];
      exercises.push({
        ...chosen,
        targetMuscle: muscle,
        prescription: prescriptionFor(chosen, goal, experience)
      });
    }

    return { ...session, exercises };
  });

  const volumeTarget = goal === 'hypertrophy'
    ? (experience === 'Beginner' ? 'Start with roughly 6 weekly direct sets for muscles trained twice per week. Build toward ~10 if technique, tolerance and recovery are good.' : experience === 'Intermediate' ? 'A practical target is roughly 8–12 challenging weekly sets per muscle, working toward ~10+ when recovery permits.' : 'Experienced lifters may use roughly 10–16 weekly sets for priority muscles, but diminishing returns and recovery matter more than chasing a number.')
    : goal === 'strength'
      ? 'Prioritize high-quality heavier sets, adequate rest and gradual load progression; avoid adding volume at the expense of technique.'
      : 'Build a repeatable routine that trains major movement patterns consistently; increase volume gradually as it becomes comfortable.';

  const weeklyDirectSets = {};
  for (const workout of workouts) {
    for (const item of workout.exercises) {
      weeklyDirectSets[item.targetMuscle] = (weeklyDirectSets[item.targetMuscle] || 0) + Number(item.prescription.sets);
    }
  }

  return {
    createdAt: new Date().toISOString(),
    settings: { days: Number(days), equipment, goal, experience },
    workouts,
    weeklyDirectSets,
    volumeTarget,
    note: 'This is a general template. Adjust exercise choices, range of motion and workload to your equipment, comfort, recovery and any clinical restrictions.'
  };
}
