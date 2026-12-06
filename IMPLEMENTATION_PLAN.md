# Implementation plan

## Cloudflare deployment milestone — 2026-12-07

Owner authorized deployment to Cloudflare Workers on its free plan, retaining Supabase. Plan: (1) add a supported OpenNext adapter, explicit Worker configuration and safe secret exclusions; (2) build and test Node and Workers runtimes, inspect browser output and fix differences; (3) authenticate the owner's Cloudflare account, configure the exact public origin and server-only secrets, deploy only free resources; (4) verify live routes/security and report any externally blocked checks. No database migration is to run automatically. Cloudflare account access, runtime credentials and actual deployed resource limits must be verified, not assumed.

Deployment and verification completed: https://vardyn-labs.ayusrivastava-dev.workers.dev . OpenNext/Next build, lint/typecheck, 22 unit tests, 25 local Workers browser tests and 17 live browser tests passed. Current version after secret binding: 3e6cb682-c670-4303-8367-497376fb8552. Six local and six live responsive homepage captures were inspected. Account dashboard showed the Free 100,000/day quota. Configuration and evidence pushed to GitHub as91fe8d0; normal local development server restored. New live lead insertion and capacity/performance measurements remain separate from these checks.

Owner scope amendment: remove spatial experience, webcam/gesture input and WebGL runtime completely. Current product has 17 conventional routes and a static SVG brand Core. Original spatial/gesture milestones are retired; retain the original master specification as history. Validate removal, all remaining routes, navigation, business demos, accessibility and lead mocks without touching live credentials/data.

Primary authority: VARDYN_MASTER_SPEC.md with later owner scope overrides. Start date: 2026-12-04. Cloudflare Free deployment authorized on 2026-12-07; purchases and paid resources remain unauthorized.

| Milestone | Scope / deliverable | Dependencies | Acceptance / verification | Status |
|---|---|---|---|---|
| M1 Foundation | npm, Next/React/TS, design tokens, centralized services, navigation/footer | Empty repository discovery | Install, lint, typecheck, shell renders | Implemented and locally verified; repaired fresh lockfile installs |
| M2 Corporate | All 17 remaining routes, full homepage narrative, service and industry content | M1 | Routes return meaningful SSR content; all internal links resolve | Verified after removal |
| M3 Visual | Static SVG metallic Core, editorial transitions, architecture | M1 | Six responsive viewport screenshots and reduced motion | Verified after removal; no 3D runtime |
| M4 Spatial | Retired by owner on 2026-12-07 | — | Route returns 404; no links or runtime | Removed and browser verified |
| M5 Gestures | Retired by owner on 2026-12-07 | — | No camera/model requests; camera disabled | Removed and browser verified |
| M6 Business systems | Discovery, documented simulator, CRM/workflow/operations concepts | M1,M2 | Deterministic tests and interaction tests | Implemented; unit/browser checks passed |
| M7 Aegis | Distinct page, financial views, human-reviewed invoice demonstration | M1 | Workflow/view tests and explicit simulation labels | Implemented; dashboard/review workflow checks passed |
| M8 Conversion | Seven-step form, secure endpoint, Supabase migration/env docs | M1 | Validation, failures, configuration, spam/rate-limit tests | Regression passed; one live save verified from owner screenshots; negative live permission tests open |
| M9 QA | Static/unit/E2E, responsive screenshot review, a11y/security/performance | M2–M8 | Actual evidence recorded, defects fixed/retested | Removal revision: lint/typecheck/build, 22 unit and 24 browser tests passed; 2 targeted browser tests repeated |
| M10 Readiness | Build, deployment/database/content guides, limitations | M9 | Reproducible setup and candid final review | Scope and handoff documentation updated; external gates remain |

Each milestone follows plan/build/test/inspect/critique/fix/retest. Central integration owns global styles, routes and dependencies. Statuses distinguish local verification from external acceptance. No demo performance data counts as measured customer outcomes. Current resume state is in TASKS.md and PROGRESS.md. No new performance measurement was made for the removal revision.
