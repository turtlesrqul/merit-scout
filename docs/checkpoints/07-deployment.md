# 07 - Deployment

Date: 2026-06-04

## Built

- `docs/deployment.md`
- `.env.example`
- Optional separate Supabase migration at `supabase/migrations/0001_demo_schema.sql`

## Required Environment Variables

- `OPENAI_API_KEY`
- `OPENAI_MODEL`

Optional separate Scout Supabase variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Commands

- Local development: `npm run dev`
- Production build: `npm run build`
- Seed note: `npm run seed:demo`

## Vercel Steps

Create a separate Vercel project for Merit Scout, add Scout-only environment variables, and deploy this repository. Do not deploy over live Merit.

## Database Reset

For local runtime, use `Reset Demo`. For a future Supabase demo project, truncate `demo_scout_runs` and `demo_shortlists`, then reload demo seed data.

## Rollback

Use deployment history in the separate Scout Vercel project.

## Validation

- `npm run build`: passed.

## Blockers

- Deployment was not performed because it is an irreversible external action requiring confirmation and credentials.

## Safety Confirmation

No live Merit deployment was touched. No files inside `../merit-reference` were modified.
