# Repository engineering instructions

Read VARDYN_MASTER_SPEC.md completely before substantial work. It is the primary product specification. Preserve user changes and the specification itself.

- Build the full Vardyn Labs business ecosystem, not a generic agency site. Use Next.js App Router, strict TypeScript, server-rendered business content and isolated client interactions.
- Follow DESIGN_SYSTEM.md and centralized content. Use the specified dark/platinum/blue palette, light editorial contrast and distinct mint Aegis identity. Never fabricate clients, results, qualifications, contact details or testimonials.
- Keep all 18 required pages substantive and linked. All controls must work. Label concepts, simulations and fictional financial data explicitly.
- Essential services must remain accessible with keyboard, touch, reduced motion and without WebGL or a camera. Camera access is opt-in, frames stay local, tracking stops on exit/unmount, and uncertainty pauses actions.
- Lazy load WebGL and MediaPipe. Prefer procedural assets and avoid unnecessary dependencies. Dispose resources and suspend offscreen/hidden animation.
- Validate leads server-side. Never log personal data or expose service credentials. Missing production configuration must return an honest failure. Development demos must never masquerade as persisted submissions.
- Use PLAN → BUILD → TEST → INSPECT → CRITIQUE → FIX → RETEST. Run lint, typecheck, unit tests and production build; run route/interaction/browser checks and inspect screenshots when available. Record actual results, not assumed passes.
- Maintain IMPLEMENTATION_PLAN.md, TASKS.md, PROGRESS.md, DECISIONS.md and QA_REPORT.md after milestones. Distinguish implemented, verified and externally blocked work. After approximately three failed repair attempts investigate or document the blocker and continue independent work.
- Parallel work is authorized by master specification section 25. Assign disjoint files with explicit interfaces and integrate centrally.
- Do not deploy publicly, buy services, create paid resources or modify unrelated repositories. Owner review, legal review, credentials and physical webcam verification are external gates.

Commands: npm run dev, npm run lint, npm run typecheck, npm test, npm run build, npm run test:e2e. Use npm and commit its lockfile. See README.md for environment setup.
