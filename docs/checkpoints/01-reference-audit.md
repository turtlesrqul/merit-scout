# 01 - Reference Audit

Date: 2026-06-04

## What Was Inspected

- `../merit-reference/package.json`
- `../merit-reference/app/layout.tsx`
- `../merit-reference/app/globals.css`
- `../merit-reference/app/page.tsx`
- `../merit-reference/app/home/page.tsx`
- `../merit-reference/app/c/[userId]/page.tsx`
- `../merit-reference/components/app-shell.tsx`
- `../merit-reference/components/projects/project-card.tsx`
- `../merit-reference/components/projects/discovery-feed.tsx`
- `../merit-reference/components/profile/people-directory.tsx`
- `../merit-reference/components/recruiter/candidate-explorer.tsx`
- `../merit-reference/components/recruiter/match-engine-controls.tsx`
- `../merit-reference/lib/matching/engine.ts`
- `../merit-reference/lib/supabase/env.ts`
- `../merit-reference/supabase/migrations/202604210001_init_merit_schema.sql`

## Current Stack

- Frontend: Next.js App Router, React, TypeScript.
- Backend: Next.js route handlers and server components.
- Database: Supabase Postgres with RLS policies.
- Auth: Supabase Auth.
- Styling: Tailwind CSS with custom `ink` and `sun` tokens.
- Component library: small local primitives (`Button`, `Card`, `Input`, `Textarea`, `Badge`), shadcn-like but hand-owned.
- Routing: App Router routes including landing, home/discovery, people, profile, candidate passport, projects, opportunities, recruiter dashboard, auth pages, and API routes.
- Data fetching: server components call Supabase helpers; client components handle filters, local interactions, and API POST actions.
- Deployment assumptions: Vercel-compatible Next app with Supabase env vars and optional OpenAI env var.

## Visual And Interaction Patterns

- Typography: IBM Plex Sans via `next/font/google`.
- Palette: warm Merit yellow (`sun`) against ink text and pale slate/off-white backgrounds.
- Spacing: centered `max-w-[1180px]` shell, dense but breathable cards, `space-y-*` rhythm.
- Motion: subtle `riseIn` page animation.
- Navigation: sticky top header, compact nav pills, global search.
- Project cards: strong artifact preview first, proof language, skill badges, proof links, author footer, "View Passport" CTA.
- Discovery page: filterable project feed with query, skill, category, and artifact filters.
- Candidate profile: public "Passport" page built around profile summary plus project evidence.
- Recruiter area: basic matching controls and candidate explorer, but not yet a recruiter-first AI workflow.
- Preview behavior: artifact preview image if available; otherwise a plain fallback. External links open in a new tab.

## Strong Patterns To Recreate

- Proof-first project cards.
- Warm sun/ink identity and IBM Plex Sans.
- Evidence language such as "Problem solved", "What was built", "Impact", and "Proof links".
- Filterable discovery surfaces.
- Candidate Passport framing, adapted into recruiter intelligence views.
- Deterministic matching foundation based on skills, projects, artifacts, and impact.
- Graceful fallbacks when previews or AI are unavailable.

## Cleanup Needed For Scout

- Remove auth requirement for the hackathon demo.
- Make recruiter workflow the primary first-run path.
- Replace generic skill overlap with a five-category evidence-grounded ranking engine.
- Add editable criteria, advanced weights, and visible ranking changes.
- Add interactive project previews rather than only external artifact links.
- Keep shortlist simple and persistent.
- Avoid using the live Supabase project or live Merit deployment.

## Decisions

- Use Next.js App Router, React, TypeScript, Tailwind, IBM Plex Sans, and local UI primitives.
- Use local seeded data for the demo runtime.
- Document a separate Supabase schema but do not connect to any live database during the build.
- Use OpenAI server-side only for JD extraction, with deterministic fallback.

## Files Created Or Modified

- Created `docs/checkpoints/01-reference-audit.md`.

## Blockers

- None.

## Safety Confirmation

No files inside `../merit-reference` were modified.
