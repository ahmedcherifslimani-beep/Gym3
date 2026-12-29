export const ACTIVITY_LEVELS = [
  { value: 1.2, label: 'Sedentary — little or no structured exercise' },
  { value: 1.375, label: 'Light — light activity 1–3 days/week' },
  { value: 1.55, label: 'Moderate — moderate exercise 3–5 days/week' },
  { value: 1.725, label: 'High — hard exercise 6–7 days/week' },
  { value: 1.9, label: 'Very high — demanding training / physical work' }
];

export function calculateNutrition({ age, sex, heightCm, weightKg, activity, goal, proteinPerKg = 1.6 }) {
  const numeric = [age, heightCm, weightKg, activity, proteinPerKg].map(Number);
  if (numeric.some((value) => !Number.isFinite(value) || value <= 0)) return null;
  if (Number(age) < 18 || Number(age) > 100 || Number(heightCm) < 100 || Number(heightCm) > 250 || Number(weightKg) < 30 || Number(weightKg) > 350) return null;

  const sexConstant = sex === 'male' ? 5 : -161;
  const bmr = 10 * Number(weightKg) + 6.25 * Number(heightCm) - 5 * Number(age) + sexConstant;
  const maintenance = bmr * Number(activity);
  const adjustment = goal === 'loss' ? -300 : goal === 'gain' ? 250 : 0;
  const calories = Math.round((maintenance + adjustment) / 50) * 50;
  const protein = Math.round(Number(weightKg) * Number(proteinPerKg));

  return {
    bmr: Math.round(bmr),
    maintenance: Math.round(maintenance),
    calories,
    protein,
    proteinRange: [Math.round(Number(weightKg) * 1.4), Math.round(Number(weightKg) * 2.0)]
  };
}
