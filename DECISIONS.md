# Decisions

- 2026-12-07: Owner authorized Cloudflare Workers Free deployment with the existing Supabase backend. Use supported OpenNext1.20.20 rather than adopting the alternate beta framework. Business pages use read-only static-assets cache/interception; no paid cache products are needed. Public origin is explicit at build and runtime. Strip generated dotenv fallbacks, use private Workers secrets, and guard deployment against origin mismatch. Local conversion QA uses disabled bindings; live browser QA excludes submission tests. No automatic SQL or live lead insertion. GitHub-connected automatic builds remain an optional setup, not an implemented claim.

- 2026-12-07: Latest owner request overrides the original spatial scope. Remove /experience, gesture/webcam controls, WebGL/Three.js/MediaPipe runtime and dependencies completely. Retain the static SVG brand Core and 17 conventional pages. Disable camera permission, remove model/CDN CSP allowances, preserve Supabase and the original master specification. Older spatial decisions below are superseded historical records.

- 2026-12-04: npm because no package manager exists; Node 22 meets Next requirements. Next App Router and React 19 with R3F 9 compatibility checked against official docs (https://nextjs.org/docs/app/getting-started/installation, https://r3f.docs.pmnd.rs/getting-started/introduction).
- Keep work local per specification; Sites skill supplies design/preview guidance, no hosted registration/deployment.
- Use original procedural 3D rather than unavailable proprietary models. No third-party photography needed to communicate the systems brand.
- Rule-based discovery and documented illustrative simulation; no claim of live generative AI or customer outcomes.
- No verified contacts/credentials supplied: keep explicit configuration, honest production failure, and document setup.
- 2026-12-06: Retain licensed Latin WOFF2 assets locally and use Next local-font preloads. The font change reduced measured text render delay; a cold server request still dominated one mobile LCP run. Record actual cold/warm measurements rather than promising a universal score.
- Desktop homepage WebGL waits for pointer entry or meaningful visible scrolling, then idle scheduling. Conventional mobile/coarse-pointer/reduced-motion pages retain the original vector sculpture; the explicit spatial route still loads 3D. This policy applies to visitors generally, with no audit-user-agent detection.
- A fixed camera-status/off bar distinguishes permission-requested from camera-active states and stays available when the scene is scrolled.
- Removed unused React Hook Form/resolver and Fontsource packages after local assets and custom typed Zod form validation were in place. Regenerated npm's incomplete optional-dependency metadata in an isolated folder; the repaired lockfile includes platform bindings and a fresh install passed all34 unit tests. Retain the lockfile for reproducibility.
