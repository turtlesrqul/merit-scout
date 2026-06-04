# 05 - AI Pipeline

Date: 2026-06-04

## Built

- Pasted JD input.
- PDF, DOCX, TXT, and Markdown upload route.
- Server-side OpenAI extraction.
- Criteria editor.
- Advanced weight sliders.
- Hybrid ranking engine.
- Strength and gap explanations.
- Score breakdowns.
- Fallback mode.
- Error and loading states.

## AI Request Flow

`components/scout-workspace.tsx` sends JSON or multipart form data to `app/api/extract-jd/route.ts`. The server extracts readable text, calls OpenAI with `OPENAI_API_KEY`, validates strict JSON, and returns sanitized criteria.

## Input Validation

- Empty input falls back.
- Unsupported or unreadable files fall back to pasted text.
- Criteria are normalized to names, priorities, and 0-100 weights.

## Output Validation

OpenAI output is parsed from strict JSON and sanitized. Invalid output activates fallback.

## Ranking Logic

The deterministic engine scores project evidence, technical skills, role relevance, shipping signals, and bonus signals against structured project evidence.

## Grounding Approach

Candidate explanations cite project titles and specific seeded features, backend flows, outcomes, and limitations.

## API-Key Handling

`OPENAI_API_KEY` is read only in the server route. It is never exposed to the frontend.

## Limitations

- Extraction supports English-only JDs.
- PDF extraction depends on text quality.
- Ranking is deterministic and evidence-based, not an LLM judgment.

## Validation

- API fallback smoke test returned HTTP 200 with fallback reason `OPENAI_API_KEY is missing.`
- Fallback tests passed.
- Ranking and explanation tests passed.

## Blockers

- No `OPENAI_API_KEY` was present locally, so OpenAI live extraction was not exercised.

## Safety Confirmation

No files inside `../merit-reference` were modified.
