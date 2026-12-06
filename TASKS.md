# Persistent milestone tracker

## Cloudflare Workers deployment — verified

- [x] Supported adapter and Worker/build/preview/deployment commands configured without paid resources.
- [x] Lint/typecheck, 22 units, Next/Workers builds, 25 local Workers and 17 live browser checks passed. Six viewport captures actually inspected for both runtimes.
- [x] Owner authenticated Cloudflare; account dashboard confirmed Free quota. Public URL: https://vardyn-labs.ayusrivastava-dev.workers.dev .
- [x] Three runtime secrets privately configured and deployed. Live API rejected invalid/cross-origin/media-type/oversized requests with400/403/415/413. Both existing tables passed zero-row read checks; no SQL migration or lead insertion executed.
- [x] Deployment configuration, lockfile and QA evidence pushed to GitHub main as91fe8d0. Handoff records updated; local development server restored.

Latest owner authorization supersedes earlier blanket no-public-deployment scope for this Cloudflare deployment only; purchasing services remains unauthorized.

## Current owner scope: spatial experience removed

The latest owner request removes /experience, hand tracking, camera access and all WebGL/Three.js dependencies. The static SVG brand illustration, 17 conventional pages, business demos and Supabase remain. Older spatial/hardware acceptance items are retired historical scope, not work to restore. Removal QA passed; no new performance measurements were made.

Handoff updated 2026-12-07 after complete spatial removal. Implemented code and external acceptance are tracked separately.

- [x] M1 Foundation: Next/React/strict TS, npm lockfile, tokens, content, navigation and footer.
- [x] M2 Corporate website: all 17 remaining routes with substantive content and resolving navigation.
- [x] M3 Visual implementation: original static SVG Core, scroll architecture and responsive motion; no WebGL runtime.
- [x] M4 Retired by owner: spatial route and runtime removed from current scope.
- [x] M5 Retired by owner: gesture engine and webcam hardware acceptance removed from current scope.
- [x] M6 Business systems: multi-need discovery, documented simulator, architecture and interactive CRM/workflow/operations/platform concepts.
- [x] M7 Aegis: distinct identity, four financial views and a human-reviewed invoice simulation.
- [x] M8 Live form persistence: owner-provided screenshots show a successful form confirmation and matching database row with submitted fields. One live submission verified; live negative permission/rate-limit checks remain separate.
- [x] M9 Removal QA: clean install (496 packages / 503 audited, zero reported vulnerabilities), lint/typecheck/build, 22 unit tests and 24 browser tests passed. Two removal tests repeated after strengthening the camera-request assertion. Six-size homepage and mobile navigation screenshots inspected in qa/no-spatial/. No new Lighthouse run.
- [x] M10 Handoff: guides, current scope, milestone status and QA records updated. Historical implementation snapshot:a1a0d8a. The Cloudflare deployment above supersedes the original local-only handoff.

## Exact next actions

1. Cloudflare site is live at the URL above. Local launch: npm run dev. Read README.md and QA_REPORT.md first when resuming. CLI deployment is configured; automatic GitHub-connected Workers Builds is documented but not connected.
2. One earlier live form save was verified from owner screenshots. A new owner-controlled submission on the deployed Cloudflare site remains a follow-up; also verify negative database-permission/rate-limit cases and remaining browser/device behavior. The local ignored .dev.vars contains disabled QA sentinels, not production credentials.
3. Remeasure current performance before making score claims. Historical pre-removal lab results: mobile score90, LCP3.3s; desktop100, LCP0.7s. INP is unmeasured.

## External acceptance gates

- [ ] Owner supplies verified contacts/social details and, optionally, a custom domain; workers.dev HTTPS origin is already configured.
- [x] Owner configures Supabase, manually runs setup and verifies a live form submission against its matching saved row (screenshot evidence).
- [ ] Independently verify live anonymous/authenticated denial and distributed rate-limit behavior.
- [ ] Owner approves legal text, controller/jurisdiction, retention/deletion and lead follow-up process.
- [ ] Safari/Firefox and manual assistive-technology checks.
- [ ] Deployed field performance, edge abuse controls and operational monitoring.
- [ ] Mobile LCP≤2.5s target: final local result3.3s. Keep this visible even though the Lighthouse score target is met.

## Manual Supabase SQL setup

- [x] Inspect all application SQL/database callers and prepare complete compatible SQL Editor script (202612070001_leads_sql_editor_setup.sql); preserve original migration/application code and do not execute SQL.
- [x] Targeted existing lead tests:17 passed. Contract/permissions/retention differences documented in docs/database-inspection.md.
- [x] Owner-provided SQL success, form confirmation and matching saved-row screenshots establish one real form-to-database persistence test. No personal data or screenshots copied into the repository.
- [ ] Live negative ACL/RLS and concurrent rate-limit tests remain unverified; a successful service-role insert does not prove those controls.

See PROGRESS.md, QA_REPORT.md and docs/known-limitations.md for evidence and scope limits.
