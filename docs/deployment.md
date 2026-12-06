# Cloudflare Workers deployment guide

The owner authorized deployment to Cloudflare Workers Free, retaining the existing Supabase project. The website is live at https://vardyn-labs.ayusrivastava-dev.workers.dev . Current version after server-secret configuration:3e6cb682-c670-4303-8367-497376fb8552. Next/Workers builds,22 units,25 local Workers browser tests and17 live read-only browser tests passed. See PROGRESS.md and QA_REPORT.md for evidence and limits. No new lead insertion or performance measurement is claimed. Do not enable paid plans or create paid resources.

## Hosting configuration

This is a full-stack Next.js application with a dynamic `/api/leads` endpoint. Deploy it as a **Worker**, not a static Cloudflare Pages export. `open-next.config.ts` uses a read-only Workers Static Assets incremental cache for build-generated pages and enables cache interception. Content changes require a rebuild; this cache does not support runtime revalidation. No R2, KV, D1, Durable Objects or Images service is configured. Supabase remains the only lead database. See the [OpenNext SSG caching guide](https://opennext.js.org/cloudflare/caching).

`wrangler.jsonc` defines the Worker name, generated `.open-next/worker.js` entry point, static asset binding and Node.js compatibility flags. Keep its Worker self-reference aligned if renaming the Worker. `keep_vars` preserves dashboard-configured runtime variables across deployments. `public/_headers` supplies static-asset security headers and immutable caching for hashed Next assets; `next.config.ts` supplies application response headers. Verify both on the deployed site.

## Public origin and private secrets

Choose the exact final `https://` origin, either the account's `workers.dev` address or an owner-controlled custom domain. Use that same origin, without a path or trailing slash, for `NEXT_PUBLIC_SITE_URL` at **build time and runtime**. Supply it explicitly in the build process environment; `cf:build` deliberately does not fall back to `.env.local` for this value. Build-time configuration is embedded in prerendered metadata; runtime configuration is used for same-origin form validation. A domain change requires rebuilding and redeploying as well as changing the runtime value. Do not deploy a build whose canonical origin is localhost.

The chosen origin is already stored in `wrangler.jsonc` under `vars.NEXT_PUBLIC_SITE_URL`, along with `LEAD_DEMO_MODE=false`. For PowerShell, set `$env:NEXT_PUBLIC_SITE_URL='https://vardyn-labs.ayusrivastava-dev.workers.dev'` before `npm run cf:build`. Change both configuration and build origin when moving to a custom domain.

| Variable | Build configuration | Worker runtime |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Required, exact public HTTPS origin | Required, same origin |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` | Optional, verified public values only | Keep consistent with the build |
| `SUPABASE_URL` | Deliberately blanked by the build wrapper | Private database URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Deliberately blanked by the build wrapper | Encrypted server-only secret |
| `LEAD_RATE_LIMIT_SECRET` | Deliberately blanked by the build wrapper | Encrypted server-only random secret, at least 32 characters |
| `LEAD_DEMO_MODE` | Forced false by the build wrapper | Leave false; production ignores development demo mode |

Store private runtime values through Cloudflare's Worker Settings → Variables and Secrets, using secret types. Never paste them into GitHub files, `wrangler.jsonc`, browser code, screenshots, logs or chat. Never prefix a privileged key with `NEXT_PUBLIC_`. Environment filenames and generated `.open-next`/`.wrangler` output are excluded from Git; `.env.example` and `.dev.vars.example` contain placeholders only. The [OpenNext environment guide](https://opennext.js.org/cloudflare/howtos/env-vars) distinguishes build variables from runtime secrets.

`scripts/cloudflare-build.mjs` invokes OpenNext with blank database/HMAC values and demonstration mode disabled, removes copied `.env`/`.env.*` files under `.open-next`, and clears `.open-next/cloudflare/next-env.mjs` to empty environment exports. OpenNext therefore has no local dotenv fallback values in the deployment artifact. Production secrets belong in Workers runtime bindings rather than a generated source module. The wrapper leaves the source `.env.local` unchanged and records the chosen build origin in generated output.

The existing `.env.local` remains valid for `npm run dev`. An optional ignored `.dev.vars` can supply explicit Workers-preview overrides. Without valid runtime secrets, `cf:preview` returns HTTP 503 for consultation delivery. Automated QA must supply explicitly disabled database values locally; do not alter `.env.local` or use live Supabase credentials for regression submissions. Missing or invalid production configuration returns an honest failure rather than a false saved-request confirmation.

## Local verification and CLI deployment

1. Use Node 22.14+ and npm. Run `npm ci --include=dev --include=optional`; OpenNext and Wrangler are deployment tools installed as dev dependencies, and platform-specific native bindings are optional dependencies.
2. Set `NEXT_PUBLIC_SITE_URL` explicitly in the process environment to the chosen exact HTTPS origin, without a trailing slash. Run `npm run lint`, `npm run typecheck` and `npm test`.
3. Run `npm run cf:build`. The wrapper rejects a missing/invalid origin before invoking the normal Next.js production build and transforming it into sanitized Workers output. A successful `npm run build` alone does not establish Workers compatibility or perform the wrapper's dotenv cleanup.
4. Run `npm run cf:preview` to inspect the generated Worker locally. Check the current 17 routes, navigation, business/Aegis demonstrations, consultation validation and errors, responsive screenshots, security headers and browser console. Use disabled database credentials for automated QA.
5. Authenticate the owner's account with `npx wrangler login`; confirm the account with `npx wrangler whoami`. Configure the exact runtime origin and private values without displaying them. Supabase schema/setup remains a separate manual owner operation; no deployment command executes the SQL migrations.
6. Run `npm run cf:deploy` only after the intended artifact and environment are verified. Its guard checks `.open-next/vardyn-build.json` against the configured Worker origin and rejects nonempty dotenv fallback exports before invoking OpenNext. It does not rebuild. For a non-publishing dry run on Windows, use `node scripts/cloudflare-deploy.mjs --dry-run --outdir=.open-next/dry-run`; direct Node invocation avoids PowerShell/npm flag handling. Rebuild after any source or public-origin change. Confirm the target account remains on Workers Free and do not accept an upgrade prompt.
7. Verify the actual HTTPS URL, response statuses, canonicals/sitemap/robots, navigation, static asset caching, application security headers and that `/experience` returns 404. Confirm consultation errors remain honest. A consented live form-to-database test is a separate controlled check; record only its outcome and remove test data through the owner's approved process.

OpenNext's [Windows support guidance](https://opennext.js.org/cloudflare) does not guarantee full native Windows support. If adapter tooling fails on Windows, keep ordinary Next.js development local and run the adapter build on WSL/Linux or a Linux CI runner. Record the failure and the actual successful alternative; do not claim that a Node-only build proves Workers readiness.

The current revision actually built and previewed successfully on native Windows. Run isolated local regression with `E2E_TARGET=cloudflare` and `E2E_EXPECTED_ORIGIN` equal to the build origin. The ignored local `.dev.vars` contains disabled QA sentinels. Live mode requires `E2E_TARGET=live`, explicit HTTPS `E2E_BASE_URL` and `E2E_EXPECTED_ORIGIN`; its allowlist excludes conversion tests that could submit leads. Keep successful live submission testing owner-controlled.

## GitHub-connected Workers Builds

In Cloudflare **Workers & Pages**, create a Worker and connect the `Ayu-Connect/Vardyn` GitHub repository. Select the Workers deployment path, the repository root and `main` as the production branch. The configured commands are:

The existing site was deployed through the CLI; this automatic GitHub build integration is documented but not connected. Reuse the existing `vardyn-labs` Worker when adding it rather than creating a duplicate.

| Setting | Value |
|---|---|
| Install | `npm ci --include=dev --include=optional` |
| Build | `npm run cf:build` |
| Deploy | `npm run cf:deploy` |

Set `NEXT_PUBLIC_SITE_URL` and optional verified public contact values in **Build variables and secrets**. The exact origin must be supplied there for `cf:build` to start. Also set the runtime origin and private secrets in the Worker's **Variables and Secrets**; build settings do not automatically configure runtime bindings. Do not put the Supabase service key or HMAC secret into build settings: the wrapper deliberately blanks them during the build. The installed adapter's deploy command forwards its arguments to Wrangler, and the committed `keep_vars` setting preserves runtime variables. After a GitHub push, inspect the actual build/deployment result and deployed revision rather than assuming a push succeeded in production. See the [official setup guide](https://opennext.js.org/cloudflare/get-started).

## Remaining launch acceptance

Review verified business contacts, legal drafts, controller/jurisdiction, retention/deletion, consent wording and the lead follow-up process. The owner supplied evidence of one earlier live Supabase save; that does not independently verify the new Cloudflare deployment, negative RLS/ACL cases or concurrent limiter behavior. No email notification or live accounting integration is configured.

Free quotas are resource limits, not a guaranteed visitor capacity. Measure Worker resource use and deployed performance before making capacity or performance claims. Earlier local Lighthouse reports remain historical. Configure appropriate abuse controls and operational monitoring within the approved free scope; do not silently enable a paid feature.
