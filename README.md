# Vardyn Labs

An original Next.js website for an integrated technology and business transformation company. The current scope is a 17-route business website with an original static SVG brand Core, interactive business demonstrations, an Aegis financial workspace and a seven-step consultation form.

`VARDYN_MASTER_SPEC.md` is retained as the original product brief. Later owner instructions take precedence where scope has changed. Persistent implementation state and actual verification evidence live in `TASKS.md`, `PROGRESS.md` and `QA_REPORT.md`.

## Run locally

Requires Node 22.14+ and npm. Run `npm ci`, copy `.env.example` to `.env.local`, then `npm run dev`. Open [the local website](http://127.0.0.1:3000). For a production preview, run `npm run build` followed by `npm run start`. Compilation and browser tools need local loopback access; restricted execution sandboxes may require approval.

## Stack and architecture

Next App Router, React 19, strict TypeScript, Tailwind's build pipeline with a custom CSS design system, Zod, Supabase, Vitest and Playwright. Server components render commercial pages; isolated client modules own navigation, discovery, demonstrations and the form. No inference-service credentials are needed for the deterministic demonstrations.

The routes cover the homepage, capabilities overview, five capability service pages, Aegis AI, industries, approach, work, R&D, company, insights, contact, privacy and terms. Six business capabilities connect through a rule-based problem explorer, an illustrative transformation simulator, an explanatory architecture diagram, four business concept previews and the Aegis workspace.

## Configuration and database

`NEXT_PUBLIC_SITE_URL` controls canonical metadata and the accepted submission origin. Set the exact public HTTPS origin at both Cloudflare build time and runtime; changing only runtime settings does not rebuild canonical URLs. Verified contact and social values are configurable; unknown details remain empty. Server-only `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `LEAD_RATE_LIMIT_SECRET` enable durable lead delivery. The owner has already configured Supabase and supplied evidence of one saved lead. Follow [lead setup](docs/lead-setup.md) for schema context; deployment does not automatically execute SQL.

Production without credentials returns an explicit failure. `LEAD_DEMO_MODE=true` works only in development and clearly states that nothing was saved or sent. Submitted personal data is not committed or logged by the application.

## Assets and content

`src/components/brand-core.tsx` exports `BrandCore`, the original static SVG illustration used for the brand's architectural Core. Other visuals use SVG and CSS. Licensed typeface files are bundled in `public/fonts` and preloaded through Next's local-font loader. The website needs no stock imagery, fabricated client logos or unverified proof points.

Follow the [content guide](docs/content-guide.md) to update centralized services, editorial copy, simulation assumptions and verified contact configuration. All business demonstrations use fictional records and documented assumptions; they do not execute production workflows or establish customer outcomes.

## Tests

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Install the official browser with `npx playwright install chromium`, then run `npm run test:e2e`. The browser suite uses the local production preview and checks current routes, navigation, demonstrations, consultation behavior, responsive layouts and accessibility.

Consult `QA_REPORT.md` for actual execution results and their scope. Earlier reports and screenshots may predate the latest simplification; they are historical evidence, not a substitute for verifying the current revision. Test source alone does not constitute a pass. Automated browser QA must override live database credentials with disabled sentinels so regression tests cannot save real submissions.

## Deployment and remaining gates

The owner selected Cloudflare Workers Free while retaining Supabase. The deployment configuration uses OpenNext with the existing Next.js application and a read-only static-assets cache; no R2, KV, D1, Images or other paid resource is configured. Workers is required for `/api/leads`; a static Pages export would not run that endpoint.

Live website: [Vardyn Labs](https://vardyn-labs.ayusrivastava-dev.workers.dev/). Deployment and live browser checks passed on 2026-12-07; see QA_REPORT.md for actual results and remaining acceptance limits.

Supply `NEXT_PUBLIC_SITE_URL` explicitly in the build process environment as the exact final HTTPS origin, without a trailing slash, then run `npm run cf:build`. The build wrapper blanks database credentials, removes generated dotenv files and clears OpenNext's local environment fallback module; production credentials must be supplied through Worker runtime bindings. It does not change `.env.local`.

Run `npm run cf:preview` to inspect the built application in the local Workers runtime. The consultation endpoint returns HTTP 503 without valid runtime secrets; automated QA must use explicitly disabled local values. `npm run cf:deploy` checks the built origin against `wrangler.jsonc`, refuses nonempty dotenv fallbacks and publishes the existing artifact without rebuilding. Follow the [deployment instructions](docs/deployment.md) for exact environment and GitHub settings. CLI deployment is configured; automatic GitHub-connected builds are not yet connected.

Read the [remaining acceptance gates](docs/known-limitations.md). Owner review must confirm contacts, the production domain, legal drafts, retention policies and the lead follow-up process. Prior owner-provided Supabase persistence evidence does not prove the new Workers deployment. No email notification or live accounting integration is represented as configured.

Performance targets require actual measurement. Use `QA_REPORT.md` for recorded measurements and their limitations; do not infer new benchmark results from the simpler asset architecture.
