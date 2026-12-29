# Gym Guide — free, local-first workout planner

A React + Vite web app MVP with an interactive 2D muscle map, exercise library, rule-based weekly plan generator, browser-based progress log, nutrition estimates and evidence references.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run test
npm run build
npm run preview
```

The static site output is written to `dist/`. It can be deployed to GitHub Pages, Cloudflare Pages or another static host. There are no paid APIs or server requirements.

## Included features

- Front, back and side interactive SVG muscle map.
- Muscle-filtered exercise library with Bodyweight, Dumbbells and Full gym groups.
- Exercise cues, goal-based set/rep ranges, progression guidance and science notes.
- Rule-based 2–5 day plan generator based on equipment, goal and experience.
- Progress logging for date, sets, reps and load using `localStorage`.
- Mifflin–St Jeor calorie estimate, activity multiplier, goal adjustment and protein target.
- Meal examples using common foods, with approximate nutrition values.
- Science page separating Stanford biomechanics/programmes from consensus evidence.

## Data and privacy

The exercise and food data are bundled locally. Plan settings, nutrition profile, selected muscle and training logs are stored in the browser's `localStorage`. No account or server is required. Data is not synchronized between devices and may be erased by clearing browser storage.

## Scientific scope and safety

This is a general educational tool, not medical advice, diagnosis, rehabilitation or an individualized coaching service. Exercise recommendations are starter ranges, not universal prescriptions. Adjust training for pain, injuries, disability, medications, recovery and clinical advice. The calorie calculator is an estimate, not measured metabolic expenditure, and is not designed for minors, pregnancy or clinical nutrition care.

Stanford's Scott Delp/OpenSim work is cited for computational biomechanics and movement mechanics; it is not misrepresented as evidence for every exercise or set/rep rule. General resistance-training prescriptions are attributed to ACSM and relevant systematic reviews/meta-analyses. See the in-app Science tab and `src/data/references.js`.

## Next implementation steps

1. Replace the stylized SVG map with a licensed, anatomically detailed 3D asset (e.g. glTF) and Three.js while preserving the `muscleId` interface.
2. Add CSV/JSON export and import for training logs.
3. Add per-muscle weekly set accounting, workout completion and progression charts.
4. Add a validated food database with serving-size editing and locale support.
5. Add optional cloud sync only if accounts and cross-device backup become necessary.

## Progressive web app

The project includes a web app manifest, an SVG app icon and a small service worker for caching the app shell and same-origin assets after the first successful visit. The service worker is registered for production builds.
