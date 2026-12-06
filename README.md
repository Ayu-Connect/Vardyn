# Vardyn Labs

### Engineered for What's Next.

A business website for an integrated technology and business transformation company, connecting digital engineering, AI and automation, growth, business operations, cloud infrastructure and financial operations through Aegis AI.

**[Visit website](https://vardyn-labs.ayusrivastava-dev.workers.dev/)** · **[Explore capabilities](https://vardyn-labs.ayusrivastava-dev.workers.dev/capabilities)** · **[Start a conversation](https://vardyn-labs.ayusrivastava-dev.workers.dev/contact)**

![Vardyn Labs desktop homepage, captured during deployment verification](qa/cloudflare-live/home-1440x900.png)

**Next.js App Router · TypeScript · Cloudflare Workers · Supabase**

## Contents

- [Product overview](#product-overview)
- [Technology stack](#technology-stack)
- [Quick start](#quick-start)
- [Environment configuration](#environment-configuration)
- [Consultation backend](#consultation-backend)
- [Development commands](#development-commands)
- [Testing and verification](#testing-and-verification)
- [Cloudflare deployment](#cloudflare-deployment)
- [Repository structure](#repository-structure)
- [Content and design updates](#content-and-design-updates)
- [Documentation](#documentation)
- [License](#license)

## Product overview

The website presents six connected business capabilities:

| Capability | Focus |
| --- | --- |
| Digital Engineering | Websites, applications, enterprise software and integrations |
| AI and Automation | Intelligent agents, document workflows and business automation |
| Growth and Customer Acquisition | CRM-connected acquisition, sales pipelines and conversion systems |
| Business Operations | Operational workflows, reporting and connected internal systems |
| Cloud and Scalability | Infrastructure, DevOps, reliability and performance engineering |
| Aegis AI | Accounting and financial operations with human oversight |

### Implemented experiences

- **17 substantive pages** covering services, industries, company information, demonstrations, consultation and legal drafts.
- **Business discovery:** multi-select challenges map to relevant capabilities through transparent recommendation rules.
- **Transformation simulator:** adjustable business assumptions illustrate changes in workload, visibility and integration.
- **Connected architecture:** an interactive diagram explains how business systems exchange information.
- **Concept demonstrations:** CRM handoffs, workflow approvals, operations exceptions and platform distribution.
- **Aegis workspace:** fictional financial views and an invoice simulation requiring human review.
- **Seven-step consultation:** validation, back navigation, review, consent and Supabase-backed lead delivery.
- **Responsive interface:** keyboard navigation, touch controls, reduced-motion support, original SVG/CSS artwork and locally hosted fonts.

Demonstrations use fictional records and documented assumptions. Recommendations are rule-based; simulated outcomes do not represent measured customer results. Successful lead storage does not send an email notification or create a CRM record.

### Page directory

| Area | Routes |
| --- | --- |
| Homepage | `/` |
| Capabilities | `/capabilities` |
| Services | `/capabilities/engineering`, `/capabilities/intelligence`, `/capabilities/growth`, `/capabilities/operations`, `/capabilities/scale` |
| Financial operations | `/aegis-ai` |
| Industries and approach | `/industries`, `/approach` |
| Demonstrations and research | `/work`, `/labs`, `/insights` |
| Company and consultation | `/company`, `/contact` |
| Legal drafts | `/privacy`, `/terms` |

## Technology stack

| Layer | Implementation |
| --- | --- |
| Application | Next.js 16.5 App Router, React 19.3, strict TypeScript |
| Rendering | Server-rendered business content with isolated client interactions |
| Styling | Custom CSS design system with Tailwind's build pipeline |
| Artwork and typography | Original SVG/CSS visuals and licensed local WOFF2 fonts |
| Validation | Shared Zod schemas and server-side request checks |
| Database | Supabase Postgres, JSONB lead details and a rate-limit RPC |
| Hosting | Cloudflare Workers through OpenNext, with Workers Static Assets |
| Verification | Vitest, Playwright and axe accessibility checks |

```mermaid
flowchart LR
    Visitor[Visitor] --> Worker[Cloudflare Worker]
    Worker --> Assets[Build-generated pages and static assets]
    Worker --> API[Next.js lead endpoint]
    API --> Checks[Validation, origin and spam checks]
    Checks --> Database[(Supabase: rate limit and lead storage)]
```

The current deployment uses a read-only static-assets cache. Content changes require a rebuild. Supabase remains the lead database; no R2, KV, D1 or Durable Objects are configured.

## Quick start

### Prerequisites

- Node.js **22.14 or newer** and npm.
- Git for cloning the repository.
- A configured Supabase project for real lead delivery, or development demo mode to explore the form without saving data.

### 1. Clone and install

```sh
git clone https://github.com/Ayu-Connect/Vardyn.git
cd Vardyn
npm ci --include=dev --include=optional
```

Use the committed lockfile. Optional dependencies include platform-specific native bindings needed by the tooling.

### 2. Configure a fresh local checkout

Create `.env.local` from the template. Preserve an existing configured `.env.local`.

**PowerShell**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux**

```sh
cp .env.example .env.local
```

Fill in the values described below. For a local form demonstration without database access, set `LEAD_DEMO_MODE=true` and run the development server. The response explicitly states that nothing was sent or saved.

### 3. Start development

```sh
npm run dev
```

Open **[http://127.0.0.1:3000](http://127.0.0.1:3000)**. Keep `NEXT_PUBLIC_SITE_URL` aligned with that origin for local form submissions. Restart the server after changing environment values.

## Environment configuration

| Variable | Purpose | Local / production configuration |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonicals, sitemap and accepted form origin | Local: `http://127.0.0.1:3000`. Production: exact HTTPS origin at build time and runtime, without a trailing slash. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public business email | Optional; populate only with a verified business contact. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public business phone | Optional; populate only with a verified business contact. |
| `SUPABASE_URL` | Supabase project URL | Required for real delivery; local `.env.local` and private Worker runtime configuration. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side database access | Required for real delivery; an encrypted Worker secret in production. |
| `LEAD_RATE_LIMIT_SECRET` | Keys email hashes for rate limiting | Required for real delivery; random value of at least 32 characters, stored as a Worker secret. |
| `LEAD_DEMO_MODE` | Development-only form demonstration | Default `false`; `true` skips persistence only under `npm run dev`. Ignored in production. |

`NEXT_PUBLIC_*` values are public and may be embedded into browser assets. Keep service credentials and the rate-limit secret server-only. Git ignores `.env.local`, `.dev.vars`, generated Worker output and local Wrangler state; the committed example files contain no production credentials.

## Consultation backend

The form submits JSON to `POST /api/leads`:

1. Validate configuration, request origin, content type and body size.
2. Validate fields, consent, honeypot and completion timing.
3. Apply a process-local attempt bound and the durable Supabase rate limiter.
4. Insert the consultation into `consultation_leads`.
5. Return a reference only after a successful insert.

| Database object | Responsibility |
| --- | --- |
| `consultation_leads` | UUID reference, creation time, JSONB details and consent version |
| `lead_rate_limits` | Keyed email hash, rate window and attempt count |
| `consume_lead_rate_limit(text)` | Atomic allowance of five attempts per 15-minute window |

The supplied SQL enables RLS and explicit service-role permissions. Application errors avoid exposing submitted personal information or provider details. Missing production configuration returns an honest `503` response.

For a **new database**, follow [lead setup](docs/lead-setup.md) and review [the database contract](docs/database-inspection.md). The complete manual SQL Editor script is [202612070001_leads_sql_editor_setup.sql](supabase/migrations/202612070001_leads_sql_editor_setup.sql). Migrations are an owner-controlled operation; deployment commands do not execute SQL. Define a retention process for leads and rate-limit records before accepting production submissions.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check strict TypeScript types |
| `npm test` | Run Vitest unit tests |
| `npm run build` | Create a Next.js production build |
| `npm run start` | Serve the existing Next.js production build locally |
| `npm run test:e2e` | Run Playwright against a local production preview |
| `npm run cf:build` | Build and sanitize the Cloudflare Worker artifact |
| `npm run cf:preview` | Preview the built application in the local Workers runtime |
| `npm run cf:deploy` | Validate and publish the existing Worker artifact |

`start`, `cf:preview` and `cf:deploy` use an existing build. Rebuild after source, content or public-origin changes.

## Testing and verification

Run the static and unit checks:

```sh
npm run lint
npm run typecheck
npm test
```

Install Chromium once for browser checks:

```sh
npx playwright install chromium
```

### Isolated local browser QA

The full conversion suite includes a real request expecting disabled database delivery. Run it against a dedicated local production preview with invalid QA credentials. Stop any server already listening on port 3000 before starting this check.

In a **separate PowerShell terminal**:

```powershell
$env:SUPABASE_URL='https://qa-disabled.invalid'
$env:SUPABASE_SERVICE_ROLE_KEY='QA_DISABLED'
$env:LEAD_RATE_LIMIT_SECRET='QA_DISABLED'
npm run build
npm run test:e2e
```

These process overrides leave `.env.local` unchanged. Close the QA terminal afterward. Workers-runtime QA uses `E2E_TARGET=cloudflare` and an ignored `.dev.vars` containing disabled credentials; see the [deployment guide](docs/deployment.md). Live mode has an explicit test allowlist that excludes conversion submission tests.

### Recorded deployment verification

The **2026-12-07 deployment** recorded:

| Verification | Recorded result |
| --- | --- |
| Lint, TypeScript, Next.js and OpenNext builds | Passed |
| Unit tests | 22 passed |
| Isolated local Workers browser tests | 25 passed |
| Live read-only browser tests | 17 passed |
| Responsive visual review | Six homepage viewports inspected locally and live |
| Live API rejection checks | Expected `400`, `403`, `415` and `413` responses |
| Supabase connectivity | Both tables passed zero-row checks |

Evidence and limitations are in [QA_REPORT.md](QA_REPORT.md), [local Workers captures](qa/cloudflare/) and [live captures](qa/cloudflare-live/). These are dated results, not guarantees for future revisions or traffic capacity. A new successful form-to-database submission on the deployed site remains an owner-controlled follow-up. No new Lighthouse or field-performance result is claimed for this deployment.

## Cloudflare deployment

**Live origin:** `https://vardyn-labs.ayusrivastava-dev.workers.dev`

The application runs on **Cloudflare Workers**, including its dynamic lead endpoint. The deployment targets the existing `vardyn-labs` Worker.

For an authorized deployment from PowerShell:

```powershell
npx wrangler login
$env:NEXT_PUBLIC_SITE_URL='https://vardyn-labs.ayusrivastava-dev.workers.dev'
npm run cf:build
npm run cf:preview
```

After inspecting the preview, stop it with `Ctrl+C`, then publish:

```powershell
npm run cf:deploy
```

- Keep the build origin equal to `vars.NEXT_PUBLIC_SITE_URL` in `wrangler.jsonc`.
- Configure `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `LEAD_RATE_LIMIT_SECRET` as private Worker runtime secrets.
- The build wrapper blanks database/HMAC values and removes generated local dotenv fallbacks. It preserves the source `.env.local`.
- The deployment guard rejects origin mismatches and nonempty dotenv fallbacks. It publishes the built artifact without rebuilding.
- A custom-domain change requires updating configuration, rebuilding and redeploying.

**Automatic deployment from GitHub is not connected.** Pushing to `main` updates the repository; publishing currently requires the deployment command. The [deployment guide](docs/deployment.md) explains optional GitHub-connected Workers Builds, Windows tooling notes and operational checks.

## Repository structure

```text
src/
  app/                 App Router pages, metadata, styles and /api/leads
  components/          Navigation, SVG artwork, forms and business demonstrations
  config/              Public origin and verified contact configuration
  content/             Centralized capabilities, industries and commercial copy
  features/business/   Discovery recommendations and simulation model
  lib/leads/           Validation, request handling and rate-limit logic
public/fonts/          Local fonts and their licenses
supabase/migrations/   Owner-controlled database setup scripts
e2e/                   Browser, accessibility, hosting and interaction checks
scripts/               Protected Cloudflare build and deployment wrappers
docs/                  Deployment, database, content and acceptance guides
qa/                    Dated verification artifacts and screenshots
open-next.config.ts    Workers adapter and static-assets cache configuration
wrangler.jsonc         Worker entry point, bindings and public runtime settings
```

## Content and design updates

| Change | Start here |
| --- | --- |
| Capabilities, services, industries and recommendation mappings | `src/content/site.ts` |
| Public origin, verified contacts and social links | `src/config/site.ts` and environment configuration |
| Page-specific editorial content | `src/app/` |
| Design tokens, typography and responsive layouts | `src/app/globals.css` and [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |
| Brand Core illustration | `src/components/brand-core.tsx` |
| Simulator assumptions | `src/features/business/model.ts` |
| Financial and business concept demonstrations | `src/components/business-demos.tsx` |
| Consultation validation and delivery | `src/lib/leads/` and `src/app/api/leads/route.ts` |

Keep stable capability IDs consistent across navigation, discovery and forms. Use verified business details, label demonstrations accurately, and retain bundled font license notices. See the [content guide](docs/content-guide.md).

## Documentation

| Document | Purpose |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Application structure and hosting boundaries |
| [Deployment guide](docs/deployment.md) | Workers setup, secrets, publishing and live checks |
| [Lead setup](docs/lead-setup.md) | Consultation storage, spam controls and privacy |
| [Database inspection](docs/database-inspection.md) | SQL inventory, application contract and permissions |
| [Content guide](docs/content-guide.md) | Copy, configuration and asset maintenance |
| [QA report](QA_REPORT.md) | Actual checks, evidence and verification limits |
| [Known limitations](docs/known-limitations.md) | Owner acceptance and operational follow-ups |
| [Tasks](TASKS.md) / [Progress](PROGRESS.md) | Current handoff and session resume state |
| [Implementation plan](IMPLEMENTATION_PLAN.md) / [Decisions](DECISIONS.md) | Milestones and engineering choices |
| [Repository instructions](AGENTS.md) | Persistent engineering requirements |
| [Original specification](VARDYN_MASTER_SPEC.md) | Original product brief; later owner scope decisions take precedence |

Legal drafts, retention policy, verified business contacts, lead follow-up and additional browser/device acceptance remain owner responsibilities. Performance and resource use require actual measurement.

## License

Distributed under the [MIT License](LICENSE). Bundled fonts retain their separate license notices in `public/fonts`.
