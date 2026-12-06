# Repository engineering instructions

Read VARDYN_MASTER_SPEC.md completely before substantial work. It is the primary product specification. Preserve user changes and the specification itself.

Current owner scope overrides the original spec: spatial experience, webcam/gesture tracking and WebGL were removed at the owner's request. Keep /experience absent, no camera access, no tracking/model downloads and no Three.js/MediaPipe dependencies. Retain the static SVG brand illustration, conventional capability explorer and other business demonstrations. Historical specification/QA records are not instructions to restore retired features.

- Build the full Vardyn Labs business ecosystem, not a generic agency site. Use Next.js App Router, strict TypeScript, server-rendered business content and isolated client interactions.
- Follow DESIGN_SYSTEM.md and centralized content. Use the specified dark/platinum/blue palette, light editorial contrast and distinct mint Aegis identity. Never fabricate clients, results, qualifications, contact details or testimonials.
- Keep all 17 remaining pages substantive and linked. All controls must work. Label concepts, simulations and fictional financial data explicitly.
- Essential services must remain accessible with keyboard, touch and reduced motion. Camera access is disabled by the website's permissions policy.
- Prefer lightweight SVG/CSS assets and avoid unnecessary dependencies. Suspend offscreen/hidden animation.
- Validate leads server-side. Never log personal data or expose service credentials. Missing production configuration must return an honest failure. Development demos must never masquerade as persisted submissions.
- Use PLAN → BUILD → TEST → INSPECT → CRITIQUE → FIX → RETEST. Run lint, typecheck, unit tests and production build; run route/interaction/browser checks and inspect screenshots when available. Record actual results, not assumed passes.
- Maintain IMPLEMENTATION_PLAN.md, TASKS.md, PROGRESS.md, DECISIONS.md and QA_REPORT.md after milestones. Distinguish implemented, verified and externally blocked work. After approximately three failed repair attempts investigate or document the blocker and continue independent work.
- Parallel work is authorized by master specification section 25. Assign disjoint files with explicit interfaces and integrate centrally.
- The owner authorized deployment of this repository to Cloudflare Workers Free, retaining Supabase. Do not buy services, create paid resources, alter unrelated repositories or execute database migrations automatically. Verify the public origin at build and runtime; keep production secrets server-only. Owner legal/content acceptance remains separate from technical deployment.

Commands: npm run dev, npm run lint, npm run typecheck, npm test, npm run build, npm run test:e2e. Use npm and commit its lockfile. See README.md for environment setup.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
