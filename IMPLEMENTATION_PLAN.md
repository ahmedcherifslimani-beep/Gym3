# Implementation plan

## Delivered in this MVP

1. **Foundation:** Vite + React project, responsive dark interface, navigation, local data modules and localStorage helper.
2. **Anatomy and discovery:** interactive anterior/posterior/lateral SVG body map; selectable muscle IDs; library filtering and equipment grouping.
3. **Exercise content:** 45 exercise records with primary/secondary muscles, technique cues, goal-based ranges, progressive-overload instructions and science notes.
4. **Training planner:** rule-based 2–5 day templates with equipment filtering, goals, experience level, rest guidance and direct weekly set accounting.
5. **Progress:** browser-based entries for date, exercise, sets, reps, load and notes; summary cards and history.
6. **Nutrition:** Mifflin–St Jeor REE estimate, activity multiplier, adjustable maintenance/surplus/deficit and protein target; common-food meal examples.
7. **Evidence and privacy:** source library that separates Stanford biomechanics / research programmes from broader exercise-science consensus; general education and medical disclaimers.
8. **Offline foundation:** web app manifest, icon and service worker cache for the first-party app shell and assets after a successful load.

## Recommended next iterations

### A. More accurate anatomy and movement visuals

- Replace the stylized SVG silhouette with a licensed anatomical model or a permissively licensed glTF mesh.
- Preserve the `muscleId` contract so each clickable 3D mesh maps to existing library records.
- Provide front, back and side camera presets, hover labels, keyboard selection and a low-motion mode.
- Do not use an asset unless the licence allows redistribution and modification in the deployed app.

### B. Stronger programming engine

- Add a user-editable weekly set target per muscle and a transparent fractional-set model for secondary work.
- Allow the user to move sessions to actual weekdays and mark workouts complete.
- Add deload prompts based on user-entered performance and perceived recovery, not automatic medical claims.
- Add exercise substitutions by movement pattern, joint comfort and available equipment.
- Add per-exercise rep-range configuration and more granular progression logic.

### C. Better progress and backups

- Add CSV/JSON export and import before adding accounts.
- Plot estimated rep-max trends and weekly direct-set totals.
- Add optional data backup reminders. Keep local-first mode available even if sync is introduced.

### D. Nutrition expansion

- Use a documented food-composition dataset with serving-size conversions and locale-aware foods.
- Allow custom recipes and meal portion adjustments.
- Explain that Mifflin–St Jeor plus an activity factor is an estimate and should be calibrated against several weeks of weight trends.
- Keep clinical nutrition needs and special populations outside the generic calculator.

### E. Deployment

- Run `npm test` and `npm run build` in a network-enabled development environment.
- Deploy the generated `dist/` directory to a static host with HTTPS.
- Verify service-worker scope and asset paths on the chosen host, especially for project subpaths such as GitHub Pages.
- Test small-phone layouts, keyboard navigation, screen readers and offline relaunch before publishing.
