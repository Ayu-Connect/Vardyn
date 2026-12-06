# Remaining acceptance gates and limitations

## Owner and external configuration

- The deployed HTTPS origin is configured at build and runtime. Verified contact/social details and any custom domain remain owner inputs; none were invented. A domain change needs a rebuild because prerendered canonical metadata is embedded at build time.
- The owner has an active Supabase project and supplied screenshots establishing one earlier live form-to-database save. This does not establish the new Cloudflare deployment's persistence, negative database permissions or concurrent rate-limit behavior. Supply private runtime secrets without exposing them. Do not execute migrations automatically. No notification service is implemented or verified.
- Review privacy/terms drafts, controller details, jurisdiction, retention/deletion procedures and consent wording with the business owner before accepting live submissions.
- Cloudflare Workers deployment and read-only live browser checks passed at https://vardyn-labs.ayusrivastava-dev.workers.dev . See PROGRESS.md and QA_REPORT.md. TLS is active; operational monitoring, appropriate abuse controls and the lead-review process remain follow-ups. No paid upgrades/resources were created. Automatic GitHub Workers Builds remains unconnected; CLI deployment works.

## Cloudflare runtime acceptance

- The OpenNext adapter preserves the existing Next.js app and its dynamic lead endpoint. A static Pages export cannot serve that endpoint. The read-only static-assets cache serves build-generated content without R2, KV, D1 or other paid cache resources; runtime revalidation is not supported. Rebuild after content changes.
- Windows support for OpenNext is limited. Adapter build/preview checks may require WSL or Linux CI even when `next dev` and `next build` work locally. Record actual results for both runtimes.
- Build variables and Worker runtime secrets are separate settings. `cf:build` requires an explicitly supplied exact HTTPS `NEXT_PUBLIC_SITE_URL`, without a trailing slash. It blanks database/HMAC values, disables demo mode, removes generated dotenv files and clears OpenNext's local environment fallback module. Keep the runtime origin consistent and configure production secrets through Workers runtime bindings. Preview without valid secrets deliberately returns HTTP 503; automated QA must supply disabled local values without modifying `.env.local`.
- Workers Free quotas do not establish this site's traffic capacity. Confirm the deployed artifact fits the current account limits and measure CPU/resource use before claiming a supported visitor count. Do not enable paid services to hide a limit.

## Demonstrations and browser acceptance

- The current site consists of 17 commercial/legal routes and an original static SVG brand Core. Business discovery, the transformation simulator, architecture exploration, concept previews and Aegis financial views remain interactive.
- Recommendations are rule-based, simulator weights are educational assumptions and financial records are fictional. Invoice extraction uses predefined sample fields. These demonstrations do not establish actual AI inference, live accounting integration, production workflow execution or client performance results.
- Chromium is the automated browser. Safari, Firefox, real phone/tablet behavior and assistive-technology testing remain manual acceptance work unless separately recorded as completed.
- Existing screenshots and test reports may predate the latest scope simplification. Keep their revision context and verify the current website before claiming they establish its acceptance.

## Performance and security scope

- Lighthouse is a local lab measurement affected by machine load, cold startup and simulated throttling. It does not establish real-user Core Web Vitals. INP needs field measurement and is not inferred from TBT. See `QA_REPORT.md` for actual runs and targets that remain open. Removing dependencies or simplifying artwork does not itself establish a new score.
- Supabase RLS and limiter SQL are supplied and reviewed in source. Owner-provided persistence evidence does not prove negative ACL/RLS or concurrent limiter checks. An email-only limiter does not prevent rotating-address abuse; trusted deployment edge controls remain necessary.
- Production CSP retains inline framework scripts. A deployment-compatible nonce policy can tighten this. External model hosts and production script evaluation permissions are unnecessary for the current site. No privileged keys enter client code.
- The prior installation recorded an ESLint 9 end-of-support warning. Toolchain maintenance remains a follow-up unless a later dependency update explicitly resolves it. Historical audit results are not promises of future vulnerability absence.
- The Cloudflare toolchain's transitive `@node-minify/terser` dependency is overridden to use `terser` 5.51.3. The subsequent installation reported zero vulnerabilities. This is an audit result for that installation, not evidence of successful unit tests, Workers builds or deployment; current results and any optional native dependency repair are tracked in `QA_REPORT.md` and `PROGRESS.md`.
