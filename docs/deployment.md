# Local build and deployment guide

No public deployment has been performed or authorized.

1. Use Node 22.14+ and run `npm ci` from the committed lockfile.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the exact public HTTPS origin before the production build; it controls metadata, canonical URLs and the accepted form origin. Configure verified contact details only.
3. Create the owner-controlled Supabase project, apply `supabase/migrations/202612040001_consultation_leads.sql` and follow `docs/lead-setup.md`. Keep the service-role key and HMAC secret server-only.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and the browser suite against the local production server. Verify the current 17-route website rather than relying on earlier reports.
5. Use a Node-compatible Next.js host with `npm run start`. Configure TLS, server-side environment values, provider WAF/rate limits, monitoring and a data retention process. A static export cannot serve this lead endpoint.
6. Review `next.config.ts` security headers for the chosen host. The current production policy restricts connections and assets to the site's own origin and does not require external model hosts. Framework hydration currently permits inline scripts; a deployment-compatible nonce policy can tighten this further. Development-only evaluation permissions must not be added to the production policy.
7. Verify one consented test lead against the configured database, then remove it through the approved owner workflow. No email notification service is configured; owners must establish their lead-review and follow-up process.
8. Obtain owner approval of copy, verified contacts, legal drafts, retention practices and remaining browser/device acceptance checks before launch. Permission to build is not permission to publish.

The static SVG brand Core and other local visual assets need no external rendering service. Never place privileged secrets in `NEXT_PUBLIC` variables. Historical lab measurements remain historical until the current revision is measured again.