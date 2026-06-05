# MeritScout UI Critique

Date: 2026-06-05

## Current Strengths

- The core story is strong: paste a hiring brief, extract criteria, rank candidates, and inspect project evidence.
- The demo path already exists and is mostly visible above the fold on `/scout`.
- The ranked candidate cards contain useful recruiter information: fit score, score breakdown, strengths, gaps, project proof, profile action, and shortlist action.
- The project preview is the strongest unique UI idea. It makes MeritScout feel evidence-led instead of resume-led.
- The seeded data is credible enough for a hackathon demo and should not be replaced with fake feature claims.

## What Feels Cluttered

- Too many surfaces use the same visual weight: yellow background, bordered cards, bordered inputs, bordered buttons, badges, and shadows all compete at once.
- The Scout workspace has two large top cards plus result cards immediately below; the recruiter has to parse a lot before the primary action becomes obvious.
- Candidate result cards are dense. Score bars, strengths, gaps, project buttons, profile, and shortlist actions all sit in one card without enough hierarchy.
- The right-side evidence panel repeats labels and badges, so it reads as another card instead of the evidence inspector.
- The landing page has three pillar cards, two CTAs, a sample search card, and a project preview all in the first viewport. It communicates the product, but it feels busy for a premium AI/search tool.

## What Feels Unclear

- "Recruiter Demo", "Run sample search", "Paste your own JD", and the floating "Reset Demo" button compete. The demo action should be the obvious first step.
- "Advanced weights" is visually prominent even though it is a secondary control.
- Results are already present on first load, but the page still asks the user to run a sample search. That is acceptable for a demo, but the hierarchy should make clear that the current list is a seeded result preview.
- The project proof inspector says "The projects prove it", but the recruiter-facing evidence hierarchy could be clearer: project title, match signals, contribution, and artifacts.

## What Looks Unfinished

- The yellow wash and many rounded cards make the app feel closer to a class project than an AI recruiting product.
- Full-page screenshots reveal sticky header repetition during full-page capture, which weakens screenshot quality for submission assets.
- Some text uses ASCII bullet hyphens in lists, which reads less polished than concise evidence rows.
- Empty state on Shortlist is functional but very plain. It should feel intentional and demo-guiding.
- The wrong candidate route `/candidates/ava-chen` produced a 404 during capture. The actual seeded route is `/candidates/maya-chen`; demo scripts and links should avoid guessed IDs.

## What Weakens Hackathon Impression

- The visual system leans heavily on one accent color. This reduces perceived trust and makes key actions less special.
- Buttons are inconsistent in perceived priority because many controls use similar size and weight.
- Recruiter-relevant metadata is present but not packaged like a decision tool. The UI should feel like "shortlist intelligence" rather than a generic card feed.
- Results are not scannable enough at a glance. A judge should immediately see rank, fit, role, top evidence, risks, and action.

## Inspiration Notes

Sources reviewed:

- Perplexity / AI search pattern: central input, sparse chrome, answer/evidence framing.
- Linear: restrained surfaces, small labels, strong row hierarchy, minimal color.
- Vercel: neutral premium shell, crisp borders, confident whitespace.
- Raycast: command-first interface, compact metadata, high signal density.
- Clay / Attio: structured data tables and CRM-style object cards with subdued badges.
- Cursor / Notion AI: AI capability presented as native workflow, not decorative sparkle.

Useful visual takeaways:

- Put the primary command near the center of the first working viewport.
- Use one dominant accent for primary action and scores; keep everything else neutral.
- Prefer rows, rails, and inspector panels over nested cards.
- Make metadata small and consistent: status, confidence, source, match signals.
- Treat evidence like citations: compact, credible, tied directly to match criteria.
- Empty states should guide the next best action, not explain the whole product.

Reference pages used during review:

- https://linear.app/homepage
- https://linear.app/now/how-we-redesigned-the-linear-ui
- https://www.raycast.com/
- https://attio.com/
- https://www.cursor.com/
- https://cursor.com/en-US/product
- https://vercel.com/platforms
- https://www.notion.com/product
