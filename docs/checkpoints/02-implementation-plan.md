# 02 - Implementation Plan

Date: 2026-06-04

## Chosen Stack

- Next.js App Router with TypeScript.
- React client components for the interactive Scout workflow.
- Tailwind CSS using Merit-inspired `ink` and `sun` tokens.
- Local seeded demo data for runtime.
- OpenAI JavaScript SDK in a server-side route for JD extraction.
- Optional separate Supabase project for persisted demo data after submission setup.
- Vitest for ranking, fallback, seed integrity, and shortlist/reset logic tests.

## Architecture

- `app/`: routes, layout, and API route handlers.
- `components/`: app shell, Scout workflow, cards, preview demos, and reusable UI primitives.
- `data/`: seeded fictional candidates and projects.
- `lib/`: ranking engine, JD fallback/extraction helpers, shortlist storage helpers, seed validation.
- `supabase/`: separate demo schema only; no live connection.
- `docs/`: checkpoints, architecture, deployment, fallback, and submission docs.

## Routes

- `/`: landing page.
- `/scout`: primary AI recruiter workflow.
- `/talent`: seeded candidate directory.
- `/projects`: project-first discovery view.
- `/shortlist`: locally persisted shortlist.
- `/candidates/[id]`: split recruiter intelligence and project evidence profile.
- `/api/extract-jd`: server-only OpenAI JD extraction with deterministic fallback.

## Supabase Schema Plan

- `demo_candidates`
- `demo_projects`
- `demo_candidate_projects`
- `demo_shortlists`
- `demo_scout_runs`

Use UUID primary keys, indexes on role/skills/tags, JSONB evidence fields, and RLS policies scoped to a demo recruiter user if persisted storage is later enabled.

## AI Pipeline

1. Recruiter pastes, edits, or uploads an English JD.
2. Server route parses text/PDF/DOCX input.
3. OpenAI extracts structured criteria into validated JSON.
4. If AI or parsing fails, fallback returns precomputed full-stack criteria.
5. Client runs deterministic hybrid ranking against structured project evidence.
6. Explanations cite project features and limitations.

## Ranking Logic

Default category weights:

- Project evidence: 35%
- Technical skill match: 25%
- Role relevance: 20%
- Shipping signals: 15%
- Bonus signals: 5%

Criteria weights are editable, and rankings update immediately after rerun.

## Fallback Behavior

- Missing `OPENAI_API_KEY`, invalid JSON, API failure, network failure, parse failure, or timeout activates deterministic fallback.
- UI remains usable and shows a subtle developer-facing fallback indicator.
- Fallback is documented in `docs/fallback-mode.md`.

## Deployment Setup

- Separate GitHub repository.
- Separate Vercel project.
- Separate Supabase project if persistence is enabled.
- Environment variables in `.env.example`, never committed secrets.

## Testing Strategy

- Ranking calculations and normalization.
- Criteria edits.
- Deterministic fallback criteria.
- Seed data integrity.
- Shortlist persistence helpers.
- Demo reset state.
- JD parsing fallback behavior.
- Explanation grounding.

## Implementation Order

1. Scaffold Next app and design tokens.
2. Build route shells and navigation.
3. Add seeded candidate/project evidence.
4. Build previews, cards, directory, shortlist, reset.
5. Add AI extraction route, upload handling, criteria editor, ranking engine.
6. Add tests, docs, and deployment/submission package.

## Risks And Mitigations

- AI credentials may be absent: deterministic fallback keeps demo working.
- PDF/DOCX parsing may fail on unusual files: text fallback and visible error handling.
- Seeded claims could feel unsupported: every explanation must cite seeded project evidence.
- Deployment confusion with live Merit: docs and env naming explicitly require a separate Vercel/Supabase setup.

## Files Created Or Modified

- Created `docs/checkpoints/02-implementation-plan.md`.

## Blockers

- None.

## Safety Confirmation

No files inside `../merit-reference` were modified.
