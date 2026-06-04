# Merit Scout

Scout talent through proof of ability.

Merit Scout is a standalone hackathon prototype inspired by Merit. Recruiters paste or upload a job description, extract role criteria with AI, rank seeded candidates through structured project evidence, inspect interactive previews, and save promising builders to a shortlist.

## Problem

Early-career hiring often overweights pedigree and keywords. Recruiters need a faster way to discover candidates before they apply and understand whether the candidate can actually build.

## Solution

Merit Scout ranks people by fit and proves the ranking through their work. Every score is grounded in seeded project evidence: features built, backend flows, interactions, outcomes, and limitations.

## Key Features

- No-login recruiter demo.
- Editable sample Full-Stack Developer JD.
- Pasted JD and PDF/DOCX/TXT upload support.
- Server-side OpenAI extraction through `OPENAI_API_KEY`.
- Deterministic fallback when AI or parsing is unavailable.
- Editable priorities and advanced sliders.
- Hybrid ranking with five category scores.
- Candidate strengths and gaps citing project-level evidence.
- Talent, Projects, and Shortlist pages.
- Split candidate profile with recruiter intelligence and project previews.
- Eight local interactive mini-product previews.
- Reset Demo action for repeatable judging.

## Screenshots

Add hackathon screenshots here after deployment:

- Landing page
- Scout ranking workflow
- Candidate split profile
- Interactive project preview

## Demo Flow

1. Open `/`.
2. Click `Try Merit Scout`.
3. On `/scout`, click `Run sample search`.
4. Edit criteria priorities or open `Advanced weights`.
5. Inspect ranked candidates and project proof.
6. Save a candidate.
7. Open `/shortlist`.
8. Use `Reset Demo` to rerun.

## Architecture

- Frontend: Next.js App Router, React, TypeScript, Tailwind.
- UI: local primitives inspired by Merit (`Button`, `Card`, `Badge`, `Input`).
- Data: local seeded fictional candidates and projects in `data/seed.ts`.
- AI: `app/api/extract-jd/route.ts` uses the official OpenAI SDK server-side.
- Ranking: deterministic hybrid scoring in `lib/ranking.ts`.
- Shortlist: localStorage-backed demo persistence.
- Supabase: optional separate demo schema documented in `supabase/migrations/0001_demo_schema.sql`.

## Ranking Formula

- Project evidence: 35%
- Technical skill match: 25%
- Role relevance: 20%
- Shipping signals: 15%
- Bonus signals: 5%

The engine scores structured evidence only. It does not invent claims.

## Fallback Mode

If `OPENAI_API_KEY` is missing or extraction fails, the app uses deterministic Full-Stack Developer criteria and keeps the UI usable. See `docs/fallback-mode.md`.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Supabase variables are optional for this local seeded prototype and must belong to a separate Merit Scout project, never live Merit.

## Testing

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Deployment

Deploy only to a separate Vercel project:

```bash
npx vercel
npx vercel env add OPENAI_API_KEY
npx vercel deploy --prod
```

Do not connect this repository to the live Merit Vercel project.

## Limitations

- Seeded candidates are fictional.
- Supabase persistence is documented but not required at runtime.
- PDF/DOCX parsing depends on document text quality.
- OpenAI output is used only for criteria extraction; ranking remains deterministic.

## Roadmap

- Persist Scout runs and shortlists in a separate Supabase project.
- Add recruiter notes and candidate comparison after the core flow.
- Add deeper project-preview sandboxes.
- Selectively migrate evidence-grounded recruiter ideas back into Merit after review.

## Safety

Merit Scout is a standalone hackathon prototype inspired by Merit. It does not modify, deploy over, or connect to the live Merit application.
