# knowledge.db

A minimalist, monochromatic, fully client-side encyclopedia and interactive atlas mapping human knowledge across four interconnected pillars and 23 disciplines.

## Coverage

- **01. Formal Sciences (5):** Mathematics, Logic, Computer Science, Statistics, Complex Systems & Information Theory
- **02. Natural & Applied Sciences (7):** Physics, Chemistry, Biology, Earth & Space Sciences, Engineering & Technology, Medicine & Health Sciences, Environmental & Agricultural Science
- **03. Social Sciences & History (7):** Psychology, History, Economics, Sociology & Anthropology, Political Science & Law, Geography & Spatial Sciences, Business, Management & Finance
- **04. Humanities & The Arts (4):** Philosophy, Literature, Linguistics & Media, The Arts, Religion & Mythology

Total: **307 chapters**, **104 interactive SVG models**, **555 catalog entries**, **441 timeline events**, **192 schools/paradigms**, **1,829 glossary terms**, and **587 quiz items**.

## Run Locally

**Prerequisites:** Node.js (or Bun, used in GitHub Pages CI)

1. Install dependencies:
   `npm install`
2. Start the development server:
   `npm run dev`

No API keys or backend server are required.

## Scripts

- `npm run dev` — Start the Vite dev server on port 3000
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)
- `npm run validate` — Verify taxonomy DAG integrity, manifest parity, foreign keys, and KaTeX syntax across all 23 modules
- `npm run build:offline` — Build the self-contained single-file bundle at `public/knowledge-db-offline.html`
- `npm run build` — Build the offline bundle and the code-split production site in `dist/`
- `npm run preview` — Preview the production build locally
- `npm run clean` — Remove build outputs (`dist/`, `dist-offline/`, `public/knowledge-db-offline.html`)

## Project Docs

- [`SCOPE.md`](./SCOPE.md) — Discipline map, pillar structure, and content counts
- [`STANDARDS.md`](./STANDARDS.md) — Architecture, design, content, and verification rules
