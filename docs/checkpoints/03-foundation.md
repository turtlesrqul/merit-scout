# 03 - Foundation

Date: 2026-06-04

## Built

- Next.js App Router project structure.
- Core layout and Merit-inspired navigation.
- Landing page.
- Scout, Talent, Projects, Shortlist route shells.
- Candidate detail route.
- Shared UI primitives.
- Tailwind design tokens.
- `.env.example`.
- Local seeded data structure.

## Decisions

- Used Next.js 16, React 19, TypeScript, Tailwind, and local UI primitives.
- Replaced remote `next/font/google` with a local/system IBM Plex Sans stack to keep offline builds reliable.
- Runtime remains local seeded data; Supabase is documented separately.

## Files Created Or Modified

- `app/*`
- `components/*`
- `data/seed.ts`
- `lib/*`
- `.env.example`
- config files and package files.

## Validation

- `npm run typecheck`: passed.
- Route smoke test: `/`, `/scout`, `/talent`, `/projects`, `/shortlist`, `/candidates/maya-chen` returned HTTP 200.

## Blockers

- Browser plugin navigation/screenshot tools were not exposed in this thread; route smoke tests were run via Node fetch.

## Safety Confirmation

No files inside `../merit-reference` were modified.
