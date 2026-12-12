# Project memory

## Product intent & audience

- DealFlow AI: AI-powered B2B business matching web app (React, TypeScript, Tailwind, Vite).
- Core flows: natural-language requirement extraction → two-sided matching → ranked match cards → editable AI introductions → connection requests.
- Key demo: Sharma Foods sourcing 20,000 FSSAI-compliant pouches; reverse-match of its spare 8 tonnes/month snack capacity to Malwa Crunch (contract manufacturing).
- Data source: `companies.json` (8 companies) is the seed database; original file must never be overwritten. Changes persist via localStorage; "Reset demo data" restores the seed.
- Transparency requirements: label data as synthetic; no hardcoded match results, fabricated verification, or invented performance metrics. Must run fully locally.

## Brand personality & voice

- Professional, credible SaaS tone; emphasizes transparency and explainability (scores, pass/fail constraints shown explicitly).
- AI-generated introductions are editable and tone-selectable (professional, warm, concise).

## Visual design & UX direction

- Premium palette: navy, white, teal; clean typography; Lucide React icons only.
- Landing page: navy/teal hero, four-step Sharma Foods walkthrough, synthetic-data label on every screen.
- Dashboard with three tabs: Matching engine (NL input pre-filled with the pouches example; ranked match cards with per-constraint pass/fail and score breakdown), Reverse match (one-click capacity matching), Company directory (filters: search, industry, state, employee size, certification).
- Company profile pages detail offers, needs, budgets, certifications.
- Connections tab tracks sent requests; introductions editable before sending.
- Fully responsive; avoid static mockups — all controls functional.

## Decisions, constraints & rationale

- Matching uses hard-constraint validation (certifications, delivery region, budget overlap, minimum order) plus weighted compatibility scoring with detailed explanations; scoring type includes the score field in its return object.
- AI extraction has a rule-based fallback parser (quantity, budget, certifications, delivery region) used automatically when the AI service is unreachable; AI extraction deployed as a Supabase edge function. **AI service currently returning auth errors in-app; fallback is active and extraction is labeled "Rule-based" — pending resolution.**
- Data layer owns persistence helpers (consolidated after earlier import split); UI must not import from the wrong module.
- `DEALFLOW_APP_SOURCE.md` in project root: single-file snapshot of all 23 source files (config, pages, matching engine, AI extraction, filters, profiles, introductions, companies.json) for reference/backup only — does not auto-update; regenerate on request after app changes.
- Verification is via build + typecheck (no browser in this environment); visual QA left to the user.
- Per `.bolt/prompt`: `@/` path alias, lucide-react only, JSX/Tailwind/hooks; no extra UI/icon packages unless requested. See `.bolt/prompt` for full global instructions.

## Open questions & assumptions

- companies.json treated as complete source of truth; no backend writes — all user mutations live only in localStorage.
- AI edge function: currently failing auth in-app; production/unauthenticated availability unverified.
- No real authentication; connection requests are stored locally, not transmitted.
- Performance metrics surfaced are computed live from actual data, not precomputed; no benchmark data exists yet.