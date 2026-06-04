# Architecture

## Frontend

Next.js App Router renders the landing, Scout, Talent, Projects, Shortlist, and candidate profile routes. React client components handle JD editing, criteria updates, preview state, local shortlist persistence, and reset behavior.

## Backend

`app/api/extract-jd/route.ts` is a Node.js route handler. It accepts JSON or multipart form uploads, extracts text from TXT/MD/DOCX/PDF files, calls OpenAI server-side, validates the returned JSON, and falls back deterministically if needed.

## Supabase

The prototype runs from local seeded data. `supabase/migrations/0001_demo_schema.sql` documents a separate optional demo database schema. No live Merit database is used.

## OpenAI Integration

The route uses the official `openai` JavaScript SDK. `OPENAI_API_KEY` remains server-side only. The model defaults to `gpt-4.1-mini` through `OPENAI_MODEL`.

## Scoring Logic

`lib/ranking.ts` scores seeded evidence across project evidence, technical skill match, role relevance, shipping signals, and bonus signals. Explanations cite specific project titles and features.

## Preview Architecture

`components/project-preview.tsx` renders local interactive mini-product previews. Projects are labeled as demos/prototypes/lives honestly according to seeded evidence.

## Fallback Architecture

`lib/jd.ts` owns deterministic fallback criteria and sanitization. The API never exposes raw AI output directly to the UI.

## Demo Data

`data/seed.ts` includes fictional candidates and projects. Candidate strength varies intentionally so rankings show trade-offs.
