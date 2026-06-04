# 04 - Seeded Experience

Date: 2026-06-04

## Built

- 16 fictional candidates.
- 8 structured project evidence objects.
- 8 local interactive mini-product previews.
- Candidate cards.
- Project cards.
- Talent page.
- Projects page.
- Split candidate detail view.
- Local shortlist persistence.
- Reset Demo behavior.

## Decisions

- Seeded candidates intentionally vary in strength, polish, backend depth, AI experience, design skill, data skill, and realistic gaps.
- Interactive previews are local demos and labeled honestly.
- Shortlist uses localStorage for the no-auth demo.

## Files Created Or Modified

- `data/seed.ts`
- `components/project-preview.tsx`
- `components/project-card.tsx`
- `components/shortlist-button.tsx`
- `components/shortlist-view.tsx`
- `app/talent/page.tsx`
- `app/projects/page.tsx`
- `app/shortlist/page.tsx`
- `app/candidates/[id]/page.tsx`

## Validation

- Seed integrity tests passed.
- Shortlist helper tests passed.
- Route smoke tests returned HTTP 200.

## Blockers

- None.

## Safety Confirmation

No files inside `../merit-reference` were modified.
