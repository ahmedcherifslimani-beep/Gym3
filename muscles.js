export const MUSCLES = [
  { id: 'chest', label: 'Chest', region: 'Upper body' },
  { id: 'shoulders', label: 'Shoulders', region: 'Upper body' },
  { id: 'biceps', label: 'Biceps', region: 'Arms' },
  { id: 'triceps', label: 'Triceps', region: 'Arms' },
  { id: 'forearms', label: 'Forearms', region: 'Arms' },
  { id: 'back', label: 'Back', region: 'Upper body' },
  { id: 'lats', label: 'Lats', region: 'Upper body' },
  { id: 'traps', label: 'Trapezius', region: 'Upper body' },
  { id: 'abs', label: 'Abdominals', region: 'Core' },
  { id: 'obliques', label: 'Obliques', region: 'Core' },
  { id: 'lowerback', label: 'Lower back', region: 'Core' },
  { id: 'glutes', label: 'Glutes', region: 'Lower body' },
  { id: 'quads', label: 'Quadriceps', region: 'Lower body' },
  { id: 'hamstrings', label: 'Hamstrings', region: 'Lower body' },
  { id: 'calves', label: 'Calves', region: 'Lower body' }
];

export const MUSCLE_LABELS = Object.fromEntries(MUSCLES.map((m) => [m.id, m.label]));
