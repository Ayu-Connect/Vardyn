# Local build and deployment guide

No public deployment has been performed or authorized.

1. Use Node 22.14+ and `npm ci` from the committed lockfile.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the exact public HTTPS origin before the production build; this controls metadata, canonical URLs and accepted form origin. Configure verified contacts only.
3. Create your own Supabase project, apply `supabase/migrations/202612040001_consultation_leads.sql` and follow `docs/lead-setup.md`. Keep the service-role key and HMAC secret server-only.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, then `npm run test:e2e` with the local production server.
5. Run a Node-compatible Next.js host with `npm run start`. Configure TLS, server-side environment values, provider WAF/rate limits, monitoring and a data retention process. Never use a static export for this lead endpoint.
6. Review CSP/security headers for the chosen host. The camera policy permits same-origin camera only. Optional tracking downloads models from jsDelivr and Google; self-host these for tighter production CSP if desired.
7. Verify one consented test lead against the configured database, then remove it through the approved owner workflow. No email notification is configured; owners must establish their lead review process.
8. Obtain owner approval of copy, contacts, legal drafts and physical webcam testing before launch. Permission to build is not permission to publish.

The default CSP currently permits unsafe-inline scripts for Next hydration and unsafe-eval for the optional MediaPipe WASM runtime. A deployment-specific nonce policy and self-hosted model assets can tighten this further. No secrets belong in NEXT_PUBLIC variables.
