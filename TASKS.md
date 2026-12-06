# Persistent milestone tracker

Handoff updated 2026-12-07. The website is implemented and locally verified after dependency-lock repair and the last performance/camera-control refinements. Implemented code and external acceptance are tracked separately.

- [x] M1 Foundation: Next/React/strict TS, npm lockfile, tokens, content, navigation and footer.
- [x] M2 Corporate website: all 18 required routes with substantive content and resolving navigation.
- [x] M3 Visual implementation: original procedural Core/vector fallback, scroll architecture, responsive motion and intent-loading regressions verified.
- [x] M4 Spatial implementation: six capability contexts, nodes and unified mouse/keyboard/touch controls. Real-device touch remains a manual gate.
- [ ] M5 Gesture acceptance: actual MediaPipe, calibration/classifier/lifecycle and tests implemented; physical webcam verification remains open.
- [x] M6 Business systems: multi-need discovery, documented simulator, architecture and interactive CRM/workflow/operations/platform concepts.
- [x] M7 Aegis: distinct identity, four financial views and a human-reviewed invoice simulation.
- [ ] M8 Live conversion acceptance: seven-step form, validated endpoint, migration/RLS and configuration docs implemented; real Supabase persistence remains unverified without credentials.
- [x] M9 Local QA: clean install, lint/typecheck/build,34 unit tests and33 browser tests passed; five affected site checks passed again. Six-size visual inspection and actual performance reports recorded. External/manual acceptance and mobile LCP target remain open below.
- [x] M10 Local handoff: guides, scorecard, QA evidence, tested implementation and lockfile recorded in Git (implementation snapshot a1a0d8a). Owned preview stopped; no public deployment.

## Exact next actions

1. Owner supplies the configuration and acceptance work below. Local launch: npm run dev. Read README.md and QA_REPORT.md first when resuming. No public deployment is authorized.
2. Verify live Supabase delivery and physical device behavior when the owner provides access; do not replace those gates with mocks.
3. Profile mobile text render delay and deployed performance: final lab mobile score90, LCP3.3s; desktop100, LCP0.7s. Preserve the honest measurement history. INP is unmeasured.

## External acceptance gates

- [ ] Owner supplies verified contacts/social details and production domain.
- [ ] Owner configures Supabase, applies migration and verifies a consented live test lead and RLS behavior.
- [ ] Owner approves legal text, controller/jurisdiction, retention/deletion and lead follow-up process.
- [ ] Physical webcam testing, real touch devices, Safari/Firefox and manual assistive-technology checks.
- [ ] Deployed field performance, edge abuse controls and operational monitoring.
- [ ] Mobile LCP≤2.5s target: final local result3.3s. Keep this visible even though the Lighthouse score target is met.

See PROGRESS.md, QA_REPORT.md and docs/known-limitations.md for evidence and scope limits.
