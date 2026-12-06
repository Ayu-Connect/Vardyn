# Architecture

Production hosting: Cloudflare Workers via OpenNext, with read-only Workers Static Assets caching for build-generated pages and a dynamic /api/leads handler under Node compatibility. Supabase remains the sole lead store. Build-time public origin and runtime origin must match; generated dotenv fallbacks are stripped and privileged values exist only in Workers runtime secrets. No R2, KV, D1 or paid cache service is configured. See docs/deployment.md and QA_REPORT.md for operational commands and actual verification.

Next.js App Router, React, strict TypeScript and an npm lockfile form the application foundation. Server components render business copy, metadata and the 17 commercial/legal routes. Client islands own navigation, discovery, business demonstrations, the approach timeline and the consultation form.

The original product brief remains in `VARDYN_MASTER_SPEC.md`; later owner instructions define the current reduced scope. The brand retains its original architectural Core as a static SVG illustration.

## Content and modules

`src/content/site.ts` exports capabilities (`id`, `verb`, `title`, `short`, `description`, `services`, `path`), problem-to-capability recommendation rules, industries and process stages. These stable IDs connect service navigation, the problem explorer and consultation recommendations. `src/config/site.ts` holds the production origin and verified contact/social configuration.

- `src/components/brand-core.tsx` exports `BrandCore`, the original static SVG brand illustration. It needs no rendering engine, model downloads or client input system.
- `src/components/business-demos.tsx` exports `Discovery`, `TransformationSimulator`, `ArchitectureDiagram`, `BusinessDemos` and `AegisDemo`. Styles are colocated in `business-demos.css`; deterministic models and tests live under `src/features/business`.
- `src/components/approach-timeline.tsx` explains the progression from fragmented processes to connected operations, with a reduced-motion presentation.
- `src/components/forms/discovery-form.tsx` exports the seven-step `DiscoveryForm`. The form supports validation, review, consent and nonpersonal session draft selections.
- `src/app/api/leads/route.ts` validates requests and persists accepted leads using server-only credentials. The Supabase migration supplies row-level security and durable production rate controls.
- Route components own server-rendered editorial content, metadata and section composition. Shared navigation, footer, styles and test harness remain centrally maintained.

`BusinessDemos` and `AegisDemo` support optional `heading` and `hideIntro` props so dedicated pages can provide their own introduction without repeating visible headings.

## Data boundaries

Discovery recommendations and simulation weights are deterministic. Business and financial records are fictional local demonstration data. No live AI assessment, accounting transaction, external workflow execution or measured customer outcome is implied.

Contact information is submitted only after consent and is not logged by the application. Production submissions fail clearly when storage is unavailable. An explicitly enabled development-only submission demonstration is nonpersistent. No advertising tracker or analytics service is configured.
