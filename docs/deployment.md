# Deployment

Merit Scout must deploy separately from live Merit.

## Required Environment Variables

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

Optional future separate Supabase demo project:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Do not use production Merit credentials.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Separate Supabase Setup

1. Create a new Supabase project for Merit Scout.
2. Apply `supabase/migrations/0001_demo_schema.sql`.
3. Use demo-only seed data.
4. Store only Scout project env vars in `.env.local` or Vercel.

## Separate Vercel Deployment

1. Create or select a new Vercel project named `merit-scout`.
2. Link this repository, not the live Merit repository.
3. Add `OPENAI_API_KEY`.
4. Add optional Scout-only Supabase env vars.
5. Deploy.

```bash
npx vercel
npx vercel env add OPENAI_API_KEY
npx vercel deploy --prod
```

## Demo Reset

Use the visible `Reset Demo` action. It clears local shortlist state, restores the sample JD, resets criteria, and selects the default project preview.

## Rollback

Use Vercel's deployment history for the separate Scout project. Do not touch live Merit deployments.

## Safety Confirmation

Live Merit remains untouched. No live Merit database, deployment, repository, or credentials are required.
