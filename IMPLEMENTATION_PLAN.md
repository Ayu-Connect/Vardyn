# Implementation plan

Primary authority: VARDYN_MASTER_SPEC.md. Start date: 2026-12-04. Local implementation only; no publication authorized.

| Milestone | Scope / deliverable | Dependencies | Acceptance / verification | Status |
|---|---|---|---|---|
| M1 Foundation | npm, Next/React/TS, design tokens, centralized services, navigation/footer | Empty repository discovery | Install, lint, typecheck, shell renders | Implemented and locally verified; repaired fresh lockfile installs |
| M2 Corporate | All 18 routes, full homepage narrative, service and industry content | M1 | Routes return meaningful SSR content; all internal links resolve | Implemented; route and link browser checks passed |
| M3 Visual | Original procedural metallic Core, editorial transitions, architecture | M1 | Responsive screenshots; reduced-motion and WebGL fallback | Implemented; six-size review and final intent regression passed |
| M4 Spatial | Capability nodes, unified input state, rotation/zoom/focus/navigation | M1,M3 | Mouse/keyboard/touch tests and fallback | Implemented; conventional and synthetic-touch checks passed; physical touch open |
| M5 Gestures | Opt-in MediaPipe, calibration, classifiers, pointer, lifecycle | M4 | Synthetic tests, denial/cleanup; hardware verification separately | Implemented and synthetic/lifecycle tested; hardware acceptance open |
| M6 Business systems | Discovery, documented simulator, CRM/workflow/operations concepts | M1,M2 | Deterministic tests and interaction tests | Implemented; unit/browser checks passed |
| M7 Aegis | Distinct page, financial views, human-reviewed invoice demonstration | M1 | Workflow/view tests and explicit simulation labels | Implemented; dashboard/review workflow checks passed |
| M8 Conversion | Seven-step form, secure endpoint, Supabase migration/env docs | M1 | Validation, failures, configuration, spam/rate-limit tests | Implemented; unit/browser checks passed; live Supabase verification open |
| M9 QA | Static/unit/E2E, responsive screenshot review, a11y/security/performance | M2–M8 | Actual evidence recorded, defects fixed/retested | Local checks passed:34 unit/33 browser; mobile LCP and external/manual gates remain explicit |
| M10 Readiness | Build, deployment/database/content/gesture guides, limitations | M9 | Reproducible setup and candid final review | Local handoff complete; implementation/lockfile committed a1a0d8a; preview stopped; owner gates remain |

Each milestone follows plan/build/test/inspect/critique/fix/retest. Central integration owns global styles, routes and dependencies. Independent work owns spatial engine, business demos and conversion respectively. Statuses distinguish local verification from external acceptance. No demo performance data counts as measured customer outcomes. Current resume state is in TASKS.md and PROGRESS.md.
