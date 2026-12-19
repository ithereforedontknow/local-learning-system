# Lumen

A local-first learning app. Study English, math, science, history, geography, civics, personal finance, technology, and health from elementary to college level at your own pace.

Progress, notes, and tutor chats stay in your browser (IndexedDB). AI tutoring via Ollama or an API key is optional, and cloud sync via Discord is optional.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — build for production
- `npm run preview` — preview the production build
- `npm run lint` — run oxlint

## Tech stack

React, TypeScript, Vite, Tailwind CSS, and lucide-react.

## Optional configuration

Set in a `.env` file:

- `VITE_SYNC_API_URL` — enable cloud sync with a compatible sync server
