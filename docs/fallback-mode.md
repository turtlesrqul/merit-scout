# Fallback Mode

Merit Scout uses real AI first through `app/api/extract-jd/route.ts`.

Fallback activates when:

- `OPENAI_API_KEY` is missing.
- The OpenAI request fails.
- The OpenAI response cannot be parsed as valid criteria JSON.
- The uploaded PDF/DOCX/TXT cannot be read.
- The request has no usable text.

When fallback activates, the API returns deterministic Full-Stack Developer criteria from `lib/jd.ts`. The UI remains usable, rankings still update, and the Scout page shows a subtle developer-facing fallback notice. Fallback is resilience behavior, not the primary product claim.
