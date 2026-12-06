# Consultation setup and privacy

The seven-step form posts JSON to `/api/leads`. It collects business needs, industry/team size, existing systems/challenges, stage, estimated budget/timeline, contact details and explicit privacy consent. Recommendations are deterministic rules. No email notification or CRM integration is implied: a live success means the request was inserted into the configured Supabase database.

1. Create an owner-controlled Supabase project. No project is created by this repository.
2. For manual SQL Editor setup, run the entire `supabase/migrations/202612070001_leads_sql_editor_setup.sql` as the project postgres administrator. It includes the complete schema and supports the original migration's tables without deleting records. The original `202612040001_consultation_leads.sql` is preserved; CLI migration workflows apply them in filename order. Read `docs/database-inspection.md` for the exact application contract, compatibility guards and retention difference. This script has not been executed by the agent.
3. Copy `.env.example` to `.env.local` for local use. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and a random `LEAD_RATE_LIMIT_SECRET` of at least 32 characters. The service key is server-only. Do not prefix it with `NEXT_PUBLIC_`.
4. Set `NEXT_PUBLIC_SITE_URL` to the exact site origin. Use HTTPS in production. Configure deployment secrets through the deployment provider, never a committed file. Restart after environment changes.
5. Submit a real owner-controlled test request, inspect `consultation_leads`, and verify failure/429 responses before enabling production traffic. Delete that test record according to your policy.
6. Assign authorized staff access and establish a retention/deletion process. There is no public database read policy. Do not grant anonymous insert/select access.

Missing or invalid configuration returns HTTP 503 with an honest message: the submission has not been saved. Provider errors are never echoed or logged with submitted personal data. No silent local file storage fallback exists.

To exercise the form without persistence, use `npm run dev` with `LEAD_DEMO_MODE=true`. The response explicitly says **Development demonstration only. Nothing was sent or saved.** This flag is ignored in production. Production deployment with absent credentials must fail closed.

Spam controls include strict bounded schema/body size, honeypot, minimum completion time, same-origin checks, a process-local attempt bound and a durable atomic per-email HMAC rate limit of five attempts per 15 minutes in Supabase. The local bound is defense in depth; it is not claimed to be distributed. An email-only limit does not defeat attackers rotating addresses: configure a trusted edge WAF/IP rate limit for `/api/leads` at deployment and monitor abuse. Do not trust arbitrary `x-forwarded-for` headers. Consider an accessible challenge if real abuse warrants it. The original SQL limiter deletes stale buckets after one day; the new complete non-deleting script retains and resets them in place. Define a separate owner-approved retention process and review the privacy draft's short-lived-bucket wording before production use of that variant.

Draft persistence is session-local and restricted to business option selections. Names, email, company, free-text challenges and consent are never persisted in browser storage. Clear the draft with the form control or submit successfully. Submitted data is stored only after consent. The server keeps keyed email hashes briefly for rate limiting; it does not collect webcam frames or tracking analytics.

Owner gates: review legal text and consent wording, define retention, appoint a request recipient/process, configure edge limits, supply verified contacts and domain, and verify the live database integration. Without credentials this integration is implemented but live persistence cannot be verified.
