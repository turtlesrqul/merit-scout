# MeritScout Submission Polish Plan

Date: 2026-06-05

## Goal

Make MeritScout feel clean, premium, focused, recruiter-ready, and screenshot-worthy without changing the core flow or adding fake functionality.

## What To Remove

- Remove the dominant yellow page wash and reduce accent usage to primary actions, active states, and score highlights.
- Remove unnecessary heavy shadows and repeated gradient page hero cards.
- Reduce repeated badges in places where metadata can be shown as quiet text or compact chips.
- Remove visual competition between "Run sample search", "Upload JD", "Paste your own JD", and "Reset Demo".

## What To Simplify

- Simplify the app shell into a neutral sticky header with one compact nav group.
- Make the Scout input card feel like the main command surface.
- Make extracted criteria more compact and less card-like.
- Convert candidate result cards into clearer recruiter review panels with rank, fit, strongest evidence, risks, and actions.
- Make project/evidence previews cleaner by reducing grid decoration and tightening hierarchy.
- Make empty/loading/error states intentional, concise, and aligned with the demo path.

## What To Emphasize

- Primary action: "Run sample search".
- Product promise: hiring brief to ranked builders with project proof.
- Rank and fit score on each candidate.
- The evidence inspector as the proof surface.
- Trust signals: deterministic fallback notice, evidence tags, project contribution, gaps.

## Components To Redesign

- `app/globals.css`: neutral background, refined typography/color defaults, better focus states.
- `components/ui/*`: button, card, badge, input/textarea consistency.
- `components/app-shell.tsx`: cleaner header, lighter nav, less floating clutter.
- `app/page.tsx`: simpler landing first viewport with central demo path.
- `components/scout-workspace.tsx`: main workspace hierarchy, result card scanability, loading/error/fallback states.
- `components/project-preview.tsx`: recruiter-friendly evidence preview.
- `components/project-card.tsx`, `app/talent/page.tsx`, `app/projects/page.tsx`, `components/shortlist-view.tsx`, candidate page: align shared card language and empty states.

## What Should Stay The Same

- Routes and core user flow.
- Seeded data model and ranking behavior.
- JD paste/upload/extract behavior.
- Editable criteria and advanced weights behavior.
- Candidate profile, project preview, shortlist behavior.
- No new fake integrations, analytics, or unreleased features.

## Highest-Impact Changes Before Submission

1. Replace the yellow-heavy visual system with a neutral premium shell and restrained accent.
2. Rework the Scout screen hierarchy so the main action is obvious within five seconds.
3. Make ranked results easier to scan and more recruiter-facing.
4. Clean up project proof/evidence cards so they feel credible.
5. Improve empty, loading, fallback, and error states.
6. Capture polished after screenshots for the submission package.

## Risks Avoided

- Avoiding a full rebuild keeps the working app stable.
- Avoiding fake features keeps the demo trustworthy.
- Avoiding new dependencies keeps the build fast and lower-risk.
- Avoiding major flow changes reduces QA surface before the hackathon deadline.
