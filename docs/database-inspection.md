# Lead database inspection and manual SQL setup

Scope: repository-wide SQL and database-access search, then complete reads of the lead route, server handler, schema, form submission path and relevant tests. Credentials were not read. No database connection, migration execution or live submission was performed. Owner reports the project/environment and SQL Editor connectivity test are working; that does not independently verify these application objects.

## SQL inventory

The only existing application SQL file at inspection was `supabase/migrations/202612040001_consultation_leads.sql`. It defines both lead tables, the limiter RPC, RLS and limited role grants. It has no separate generated-type schema, Supabase Auth integration or browser database client.

The new `supabase/migrations/202612070001_leads_sql_editor_setup.sql` is a complete, manually executable SQL Editor setup and follow-up migration. It works for a new schema or the original migration's schema. Run its entire contents as the project's postgres administrator. Do not place credentials in SQL. It remains unexecuted by the agent.

## Exact application contract

`src/app/contact/page.tsx` mounts `src/components/forms/discovery-form.tsx`. The seven-step form validates through `src/lib/leads/schema.ts`, then posts JSON to `/api/leads`. Business demos/discovery recommendations do not query the database.

`src/lib/leads/handler.ts` enforces body/schema/origin/consent/honeypot/timing checks and a process-local five-attempts-per15-minutes bound. Development demo mode explicitly skips persistence. Otherwise it derives a64-character lowercase HMAC-SHA256 email key, calls `consume_lead_rate_limit` and expects a boolean `true` before saving.

`src/app/api/leads/route.ts` uses a server-only Supabase client. RPC arguments are exactly `{p_key: key}`. The subsequent insert into `consultation_leads` is exactly `{id: requestId, details, consent_version: "2026-12-04"}`. There is no frontend SELECT or database-backed authentication. The route inserts without `.select()` and returns the generated UUID as a reference after insert success.

`details` contains needs, industry, size, systems, stage, budget, timeline, name, email, company and consent. These are JSON properties, not separate SQL columns. The honeypot `website` and timing field `startedAt` are deliberately excluded from storage. Do not add unique-email constraints: repeat consultations are allowed subject to the limiter.

## Permissions and data preservation

The script enables RLS, revokes access for PUBLIC/anon/authenticated on only these two tables and grants schema usage plus explicit service_role table/function permissions. It uses SECURITY INVOKER with an empty search_path and fully qualified table references. Supabase's service_role bypasses RLS; no anonymous/authenticated policies are added.

No DROP, TRUNCATE, data backfill, record deletion, automatic function call or broad schema default-privilege changes are included. Unexpected column types/nullability/primary keys abort the transaction. New checks also reject incompatible pre-existing data by rolling back rather than silently changing it. Existing arbitrary extra columns/triggers or same-name custom constraints/indexes require owner inspection; no live catalog was available to prove an arbitrary schema compatible.

The original function deletes rate-limit buckets older than one day. This non-deleting replacement intentionally retains buckets and resets them in place after15 minutes. Attempts saturate at6 once denied. A separate owner-approved retention process is needed; the previous one-day automatic cleanup claim no longer applies after this script is installed. Neither setup script deletes consultation leads.

The primary keys index UUID/key lookups. Additional indexes cover lead creation time and rate-window timestamps. No unnecessary email uniqueness or broad JSONB index is introduced.

## Verification limits

Static source/SQL review and existing lead tests can verify the application contract. They do not prove PostgreSQL execution, concurrent SQL behavior, actual role ACLs or live lead storage. This task explicitly excludes executing the migration; apply it manually and then test through the actual form with LEAD_DEMO_MODE=false and the correct site origin. A connection SELECT1 alone is not that test.

References: https://supabase.com/docs/guides/database/functions and https://supabase.com/docs/guides/database/postgres/row-level-security .
