# Vardyn Labs

An original Next.js website for an integrated technology and business transformation company. The primary product authority is `VARDYN_MASTER_SPEC.md`; persistent work state is in `TASKS.md`, `PROGRESS.md` and `QA_REPORT.md`.

## Run locally

Requires Node 22.14+ and npm. Run `npm ci`, copy `.env.example` to `.env.local`, then `npm run dev`. Open http://127.0.0.1:3000. Production preview: `npm run build` followed by `npm run start`. Next compilation and browser tools need local loopback access; restricted execution sandboxes may require approval.

## Stack and architecture

Next App Router, React 19, strict TypeScript, Tailwind's build pipeline with a custom CSS design system, Three.js / React Three Fiber / Drei, real opt-in MediaPipe Tasks Vision, Zod, Supabase, Vitest and Playwright. Server components render business pages; isolated client modules own interactions. No AI service credentials are required for the deterministic demonstrations. Unneeded animation/state libraries are intentionally omitted.

There are 18 required commercial/legal routes, six capabilities, a rule-based problem explorer, transformation simulator, connected architecture, four business concept previews, Aegis financial workspace and a seven-step consultation form. Spatial rendering is lazy and has an original static fallback.

## Configuration and database

`NEXT_PUBLIC_SITE_URL` controls canonical metadata and accepted submission origin. Optional verified contact values are configurable; none are invented. Server-only `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `LEAD_RATE_LIMIT_SECRET` enable durable lead delivery. Apply the migration and follow [lead setup](docs/lead-setup.md). Production without credentials returns an explicit failure. `LEAD_DEMO_MODE=true` works only in development and says nothing was saved or sent. No submitted personal data is committed or logged.

## Gestures and assets

Activate gestures explicitly on `/experience`; camera access never begins automatically. Pointer, pinch, swipe, grab/rotation and two-hand zoom share actions with conventional controls. See [gesture guide](docs/gesture-guide.md) for calibration, keyboard/touch controls, data handling, third-party model downloads and hardware limitations.

All visual assets are original procedural geometry, SVG or CSS. Licensed Fontsource typeface files are bundled in `public/fonts` and preloaded with Next's local-font loader. Mobile, coarse-pointer and reduced-motion homepage visitors keep the vector Core; desktop 3D waits for interaction intent. The dedicated experience loads its scene explicitly. No stock robots, fabricated client logos or unverified proof points. See [content guide](docs/content-guide.md) to update centralized services, editorial copy, simulation assumptions and contact configuration.

## Tests

`npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Install the official browser with `npx playwright install chromium`, then `npm run test:e2e`. E2E uses the local production preview and covers routes, navigation, demonstrations, lead failures, spatial input, mocked camera lifecycle, responsive screenshots and axe accessibility checks. Check QA_REPORT.md for actual execution results; test source alone does not constitute a pass.

## Deployment and remaining gates

Follow [deployment instructions](docs/deployment.md) and the explicit [remaining acceptance gates](docs/known-limitations.md). No public deployment is performed. Owner review must confirm contacts, production domain, legal text, retention policies, live Supabase persistence and hardware gesture reliability. Demonstrations use fictional data and simulation assumptions, not measured customer outcomes. No email notification or live accounting integrations are represented as configured. Performance targets require actual measurement; consult QA_REPORT.md for evidence and remaining limitations.
