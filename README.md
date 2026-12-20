# Hypertrophy Coach
Local-first hypertrophy training and nutrition PWA (React, TypeScript, Vite, Dexie).

    npm install
    npm run dev      # develop
    npm test         # core logic tests (Node 22+, no extra deps)
    npm run build    # type-check + production build

## Deploy to GitHub Pages
Push to `main` on GitHub, then set Settings > Pages > Source: "GitHub Actions".
`.github/workflows/deploy.yml` builds with the correct base path. Hash routing means deep links work on Pages.

## Layout
- `src/core`: pure TypeScript business logic (no React, no Dexie)
- `src/db`: Dexie schema and seeding
- `src/features`: one folder per section
- `src/ui`: theme and shared styles

## Interface refresh
The app uses a refined professional dark-first interface with a muted green accent palette, clearer page hierarchy, more consistent surfaces and subtle interaction feedback. Existing workout, nutrition and progression behaviour is unchanged. Existing custom theme colours are preserved during the UI update.

## UI and mobile refinements
The primary navigation remains a five-destination bottom bar on phones; secondary destinations open in a compact, scrollable navigation sheet. Mobile tabs stay horizontally scrollable, dates remain visible in the page header, and content reserves space for the safe-area-aware navigation. Touch controls retain comfortable hit areas.

## Backups
Settings > Data exports everything as versioned JSON and imports it with a preview and an explicit replace/merge choice.
