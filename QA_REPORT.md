# QA report

## Current Cloudflare deployment verification — 2026-12-07

Live origin: https://vardyn-labs.ayusrivastava-dev.workers.dev . Active version after secrets: 3e6cb682-c670-4303-8367-497376fb8552. Owner authorized Free deployment; dashboard showed100,000 daily Worker requests and no paid upgrade was performed.

| Check | Actual result |
|---|---|
| Reproducible install | Complete cross-platform lock regenerated; npm ci --include=optional:828 installed/835 audited; zero vulnerabilities after scoped Terser5.51.3 override |
| Lint / strict TypeScript | Passed, including final live-test configuration |
| Units |22/22 across3 files passed |
| Next and OpenNext builds | Passed with final HTTPS origin;17 product/legal routes retained; native Windows build succeeded despite limited support warning |
| Deployment dry run | Passed via direct Node wrapper; gzip1,956.24KiB; no paid cache bindings |
| Origin/deployment guards | Missing/HTTP/trailing-slash build origins rejected; deployment requires matching artifact/config origin and empty local dotenv fallbacks |
| Credential artifact scan |1,489 generated files checked against existing privileged key/HMAC values: no matches; fallback exports empty |
| Isolated Workers browser suite |25/25 passed; repeated final-origin run56.0s; production credentials disabled |
| Live browser suite |17/17 passed in33.2s; live mode excludes conversion submission tests and only browses/exercises demos |
| Visual review | All six specified homepage sizes actually inspected locally and live; live mobile navigation and form also inspected; evidence in qa/cloudflare/ and qa/cloudflare-live/ |
| Live API validation | Invalid same-origin body400, cross-origin403, wrong media type415, oversized body413; all rejected before database access |
| Supabase connectivity | Both existing tables returned200 to zero-row HEAD reads; no personal records read |
| Secret configuration | Three server-only values uploaded privately through Wrangler stdin; local env unchanged; no credentials in Git or browser assets |

No new lead was inserted or deleted, no migration executed, no concurrent limiter/negative database ACL test performed, and no new Lighthouse, field or capacity result is claimed. Earlier owner screenshots establish a prior successful save, not a new Cloudflare persistence test. Custom-domain setup, verified contacts, legal/retention/follow-up approval, additional browsers/devices and field performance remain follow-ups. Automatic GitHub Workers Builds is documented, not connected.

Deployment code, lockfile and evidence were committed and pushed as91fe8d0. The normal local development server was restored. Local environment files and generated artifacts remain ignored; the development-generated next-env.d.ts difference is preserved unstaged.

During setup, npm optional-native pruning broke the unit runner twice; a complete isolated lock plus clean install restored it. A first dry-run attempt lost flags through PowerShell/npm and failed on a nonexistent entry point before publishing; direct Node invocation succeeded. No test was suppressed to obtain passes.

## Prior scope amendment — spatial removal

Owner removed the spatial/gesture/WebGL feature from scope. Prior spatial tests, screenshots and performance results below are historical evidence, not current features. Current route inventory is 17. The original master specification is preserved with the owner override recorded in AGENTS.md.

## Current removal verification — 2026-12-07

| Check | Actual result |
|---|---|
| Fresh install | npm ci --include=optional passed: 496 installed / 503 audited, zero reported vulnerabilities; repaired optional Windows binding metadata |
| Static checks | Lint, strict TypeScript and optimized production build passed |
| Unit tests | 3 files / 22 tests passed (business5, lead17); retired spatial/gesture tests deleted with their implementation |
| Browser suite | 24/24 Chromium tests passed across the 17 remaining routes, navigation, business/Aegis demos, form mocks, accessibility and screenshots |
| Removal regression | /experience returns404; no sitemap/navigation entries, canvas/video or public spatial copy; camera disabled; no hand model/camera requests; retained SVG and Labs CTA verified |
| Final targeted retest | Strengthened camera-call assertion; ESLint/typecheck and both removal browser tests passed. Sandbox could not reach existing server; approved local-access rerun passed |
| Visual inspection | All six homepage sizes listed below and mobile menu actually inspected in qa/no-spatial/; no observed clipping or layout breakage |
| Database isolation | Disabled service-key sentinels supplied only to QA child process; .env.local and live Supabase data unchanged; no SQL executed or real leads submitted |
| Performance | No new Lighthouse/field run; historical scores below do not describe this revision |

After deleting two final orphan CSS selectors, the build passed again after clearing the generated .next cache (a sandbox worker-loopback error had been cached). The full suite was repeated successfully: 24/24 in 34.8s. Its temporary server shut down automatically; normal development preview was restored. Earlier screenshot inspection remains applicable: the deleted selectors targeted absent elements.

## Historical verification before removal

Updated 2026-12-06. This report distinguishes actual local evidence from external acceptance. No live customer outcomes, webcam reliability or production measurements are invented.

## Static checks and reproducible installation

| Check | Actual result |
|---|---|
| Node / npm | v22.14.0 / 11.6.0 observed |
| Clean installation | Repaired complete lockfile; npm ci --include=optional succeeded, 553 installed packages / 560 audited, zero reported vulnerabilities |
| Lint | Passed, no findings |
| Strict TypeScript | Passed |
| Vitest | 5 files / 34 tests passed: business5, gesture/input12, lead17 |
| Production build | Passed; all18 product/legal routes, lead endpoint, sitemap, robots and OG image built |
| Final browser regression |33/33 passed, including desktop intent/mobile fallback and fixed camera-bar assertions; five site checks passed again after the final font-priority change |

The initial sandbox build failed because compiler workers could not use local loopback. The approved unrestricted production builds passed. Dependency pruning later exposed npm's missing optional-native metadata bug; an ordinary clean install reproduced the runner startup failure. Regenerating the lockfile without an existing node_modules tree restored the Windows Rolldown entry. A fresh installation and all34 unit tests then passed. No tests were removed or suppressed.

## Browser and interaction evidence

Playwright uses official Chromium159. The final33-case run verified all18 routes with unique titles/descriptions/canonicals and substantive content; resolving internal links, sitemap/robots/OG image; desktop/mobile navigation and Escape focus; capability tabs; multi-need recommendations; all simulator controls and documented assumptions; architecture connections; CRM/workflow/operations/platform concepts; four Aegis views and mandatory human invoice review; all seven form steps, validation/back/consent, non-PII draft storage and mocked failure/success responses; real unconfigured-production503; spatial keyboard/mouse/reset, browser-synthetic touch, no-WebGL and reduced-motion alternatives; no camera/model requests before consent; denied permission and cancellation/unmount track cleanup; homepage WebGL intent gating and a fixed camera-off bar inside the viewport. Full33-case HTML evidence is preserved in qa/e2e-complete-report/index.html.

The mocked201 test verifies confirmation UI and draft clearing; it is not evidence of live Supabase persistence. Browser-synthetic touch is not a real-device test. Camera tests use synthetic landmarks or mocked media objects and do not activate the owner's webcam.

Automated axe checks on homepage, contact, Aegis and spatial routes reported no serious/critical WCAG-tagged findings. Five site tests were repeated with explicit console-error capture after the font-priority change: passed, including no horizontal overflow, page/console errors or broken same-origin requests in the tested paths. These checks do not certify full WCAG2.2 conformance.

## Visual inspection

Actually captured and inspected homepage images at1920×1080,1440×900,1280×720,768×1024,390×844 and360×800. Additional reviewed images include manifesto, capability selector, discovery, connected architecture, simulator, Aegis, industries, process, contact form, dedicated engineering page, spatial context/controls, mobile navigation and footer. Evidence is in qa/.

CUA inspection also showed the actual WebGL Core at desktop size. Some fast headless captures show the intended static fallback before progressive initialization. Isolated section screenshots hide the sticky header/skip link only during capture so those fixed overlays do not obscure the section; normal viewport screenshots retain navigation.

## Measured performance

Lighthouse12.8.2, official Chromium159, local optimized production server; default simulated mobile throttling or desktop preset. These are individual lab runs, affected by server startup and machine load. Field INP is unmeasured and is not inferred from TBT.

| Report / implementation | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| lighthouse-mobile.report: initial auto-WebGL |71|96|100|100|3.2s|900ms|0.004|
| lighthouse-mobile-final.report: responsive WebGL policy |91|100|100|100|3.2s|150ms|0|
| lighthouse-mobile-fonts.report: cold local-font build |79|100|100|100|3.6s|300ms|0|
| lighthouse-desktop.report: before intent gate |79|100|100|100|0.9s|430ms|0|
| lighthouse-mobile-release.report: intent gate, warm server |90|100|100|100|3.3s|200ms|0|
| lighthouse-desktop-release.report: intent gate |99|100|100|100|0.9s|0ms|0|
| lighthouse-mobile-priority.report: final display-font priority |90|100|100|100|3.3s|180ms|0.001|
| lighthouse-desktop-priority.report: final build |100|100|100|100|0.7s|0ms|0|

The cold font run reported TTFB about2.2s and text render delay about1.34s; the warm release run reported TTFB about0.46s and render delay about2.81s. No consistent mobile LCP improvement from font preloads was established. Desktop intent loading removed the measured initial WebGL blocking work; mobile/vector alternatives remain intact. Final Lighthouse score targets are met, but mobile LCP3.3s still misses the≤2.5s target. Further mobile critical-path profiling and deployed field measurements remain follow-up work. No score is represented as a universal guarantee and INP remains unmeasured.

## Defects found, fixed and retested

- P1: Inline form errors changed accessible field names. Stable labels and separate descriptions fixed it; exact-label browser assertions passed.
- P1: Global navigation Escape stole focus from spatial controls. It now acts only for an open menu; keyboard reset/navigation passed.
- P1: Missing storage configuration could return403 due to internal/public-origin mismatch. Production now fails closed503 before reading personal data; a regression test and real local endpoint check passed.
- P1: Camera cancellation could continue model startup; generation checks close stale trackers. Cancellation, late-grant and unmount cleanup passed. The added camera-off/status bar was verified to remain fixed inside the viewport after scrolling.
- P1: Optional native dependency absent from lockfile. Isolated metadata regeneration and a fresh successful install restored the test runner.
- P2: Mobile heading clipping, tablet crowding, leaking glyph selectors, duplicated section headings and nested gutters were corrected and captured again.
- P2: Heavy initial WebGL work led to responsive and intent-based loading. Final desktop TBT0ms versus430ms before the intent gate; mobile LCP remains an explicitly open target.
- Tooling: Headless-shell screenshot capture failed. Official full Chromium captured all required sizes successfully.

## Security and privacy review

Source/tests cover bounded20KB JSON input, strict Zod validation, configured same-origin checks, honeypot/minimum completion time, safe errors and no submitted PII logging. Production missing credentials fails before reading the body. Supabase access uses server-only service credentials; migration enables RLS, revokes anonymous access and supplies an atomic keyed-email rate limiter. Live database policy execution is unverified. Deployment edge controls are still needed against rotating-address abuse.

Camera frames are not uploaded/recorded by this implementation; optional model/runtime downloads and the main-thread inference ceiling are documented. CSP tradeoffs, dependency warning and remaining device limits are in docs/known-limitations.md. The subjective15-dimension scorecard is in docs/DESIGN_REVIEW.md and is not objective evidence.

## Open acceptance gates

- Verified contacts/social details, production HTTPS domain, owner-approved legal/controller/jurisdiction and retention/lead-review process.
- Owner-configured Supabase migration/secrets, live lead persistence and live RLS/limiter verification.
- Physical webcam, actual touch devices, Safari/Firefox, manual screen reader and field performance checks.
- Deployment edge abuse controls/monitoring. No public deployment or paid resources were created.

## Recorded handoff

Implementation snapshot a1a0d8a contains the tested source, lockfile and QA evidence. Final tracker status was recorded on2026-12-07 without further application-code changes. The owned preview process was stopped and port3000 was checked to have no listener. Reproduction/setup commands and outstanding owner gates are in README.md and TASKS.md.

## Subsequent SQL-only inspection

Inspected all repository SQL and database call sites. Added the complete manual SQL Editor script 202612070001_leads_sql_editor_setup.sql and its contract/retention guide. No application feature or credential was changed. The owner reports project/environment/SQL connectivity working; the agent did not independently verify live database objects. Targeted existing lead tests:2 files,17 tests passed. SQL execution, PostgreSQL concurrency and live ACL/RLS checks were NOT performed, as requested. Existing records and the original migration were not modified. The setup transaction contains no record deletion or test inserts and does not call the limiter. No new production success is claimed.

## Subsequent owner-verified live submission

Owner-provided screenshots show a successful website submission and a database SELECT returning the matching reference identifier with the submitted form fields. One real end-to-end persistence test is now verified from that evidence. No personal values or screenshots are retained in the repository. This is not a load test or evidence of anonymous-access denial, exhaustive schema validation, or distributed/concurrent rate-limit enforcement. No additional SQL, credential inspection, or automatic submissions were performed by the agent.
