-- Vardyn Labs: complete SQL Editor setup / follow-up to 202612040001.
-- Run manually as the project postgres administrator. No credentials required.
-- Compatible with the current /api/leads route; safe to rerun on its schema.
-- Does not delete records, recreate tables, or execute the rate-limit function.
-- Unexpected existing column types / nullability / primary keys abort the
-- transaction instead of rewriting existing data. No broad default grants.
BEGIN;

CREATE TABLE IF NOT EXISTS public.consultation_leads (
  id uuid PRIMARY KEY DEFAULT pg_catalog.gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT pg_catalog.now(),
  details jsonb NOT NULL,
  consent_version text NOT NULL,
  CONSTRAINT consultation_leads_details_check
    CHECK (pg_catalog.jsonb_typeof(details) = 'object')
);

CREATE TABLE IF NOT EXISTS public.lead_rate_limits (
  key text PRIMARY KEY,
  window_start timestamptz NOT NULL,
  attempts integer NOT NULL
);

-- CREATE TABLE IF NOT EXISTS alone does not validate an existing schema.
DO $check_schema$
DECLARE expected record;
BEGIN
  FOR expected IN
    SELECT * FROM (VALUES
      ('consultation_leads', 'id', 'uuid'),
      ('consultation_leads', 'created_at', 'timestamp with time zone'),
      ('consultation_leads', 'details', 'jsonb'),
      ('consultation_leads', 'consent_version', 'text'),
      ('lead_rate_limits', 'key', 'text'),
      ('lead_rate_limits', 'window_start', 'timestamp with time zone'),
      ('lead_rate_limits', 'attempts', 'integer')
    ) AS required(table_name, column_name, data_type)
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.columns AS c
      WHERE c.table_schema = 'public' AND c.table_name = expected.table_name
        AND c.column_name = expected.column_name
        AND c.data_type = expected.data_type AND c.is_nullable = 'NO'
    ) THEN
      RAISE EXCEPTION 'Unexpected public.%.% schema; no data changed. Inspect before proceeding.',
        expected.table_name, expected.column_name;
    END IF;
  END LOOP;

  FOR expected IN SELECT * FROM (VALUES
    ('consultation_leads', 'id'), ('lead_rate_limits', 'key')
  ) AS required(table_name, column_name)
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM pg_catalog.pg_constraint AS c
      JOIN pg_catalog.pg_class AS t ON t.oid = c.conrelid
      JOIN pg_catalog.pg_namespace AS n ON n.oid = t.relnamespace
      JOIN pg_catalog.pg_attribute AS a ON a.attrelid = t.oid
        AND a.attname = expected.column_name
      WHERE n.nspname = 'public' AND t.relname = expected.table_name
        AND c.contype = 'p' AND c.conkey = ARRAY[a.attnum]::smallint[]
    ) THEN
      RAISE EXCEPTION 'Expected single-column primary key on public.%.%; no data changed.',
        expected.table_name, expected.column_name;
    END IF;
  END LOOP;
END;
$check_schema$;

-- Set defaults for future inserts; existing values are not rewritten.
ALTER TABLE public.consultation_leads
  ALTER COLUMN id SET DEFAULT pg_catalog.gen_random_uuid(),
  ALTER COLUMN created_at SET DEFAULT pg_catalog.now();

-- Apply named checks to original tables as well as newly created tables.
-- Existing incompatible records cause rollback; they are never deleted/fixed.
DO $checks$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint
    WHERE conrelid = 'public.consultation_leads'::regclass
      AND conname = 'consultation_leads_details_check') THEN
    ALTER TABLE public.consultation_leads ADD CONSTRAINT consultation_leads_details_check
      CHECK (pg_catalog.jsonb_typeof(details) = 'object');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint
    WHERE conrelid = 'public.lead_rate_limits'::regclass
      AND conname = 'lead_rate_limits_key_hex_check') THEN
    ALTER TABLE public.lead_rate_limits ADD CONSTRAINT lead_rate_limits_key_hex_check
      CHECK (key ~ '^[0-9a-f]{64}$');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_constraint
    WHERE conrelid = 'public.lead_rate_limits'::regclass
      AND conname = 'lead_rate_limits_attempts_positive_check') THEN
    ALTER TABLE public.lead_rate_limits ADD CONSTRAINT lead_rate_limits_attempts_positive_check
      CHECK (attempts >= 1);
  END IF;
END;
$checks$;

ALTER TABLE public.consultation_leads
  VALIDATE CONSTRAINT consultation_leads_details_check;
ALTER TABLE public.lead_rate_limits
  VALIDATE CONSTRAINT lead_rate_limits_key_hex_check;
ALTER TABLE public.lead_rate_limits
  VALIDATE CONSTRAINT lead_rate_limits_attempts_positive_check;

CREATE INDEX IF NOT EXISTS consultation_leads_created_at_idx
  ON public.consultation_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS lead_rate_limits_window_start_idx
  ON public.lead_rate_limits (window_start);

ALTER TABLE public.consultation_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_rate_limits ENABLE ROW LEVEL SECURITY;

-- Browser roles have no access. No permissive browser RLS policies are needed.
REVOKE ALL PRIVILEGES ON TABLE public.consultation_leads
  FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL PRIVILEGES ON TABLE public.lead_rate_limits
  FROM PUBLIC, anon, authenticated, service_role;
GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT ON TABLE public.consultation_leads TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.lead_rate_limits TO service_role;

-- Supabase service_role bypasses RLS; explicit table privileges still matter.
-- INVOKER avoids granting the function owner's wider privileges to callers.
CREATE OR REPLACE FUNCTION public.consume_lead_rate_limit(p_key text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $rate_limit$
DECLARE
  request_count integer;
  checked_at timestamptz := pg_catalog.statement_timestamp();
BEGIN
  IF p_key IS NULL OR p_key !~ '^[0-9a-f]{64}$' THEN
    RETURN false;
  END IF;

  -- Atomic UPSERT serializes competing requests for this key.
  -- The counter saturates at 6 (denied) to avoid integer overflow.
  -- No automatic deletion of existing rate-limit rows or lead records.
  INSERT INTO public.lead_rate_limits AS limits (key, window_start, attempts)
  VALUES (p_key, checked_at, 1)
  ON CONFLICT (key) DO UPDATE SET
    attempts = CASE WHEN limits.window_start <= checked_at - INTERVAL '15 minutes'
      THEN 1 ELSE LEAST(limits.attempts, 5) + 1 END,
    window_start = CASE WHEN limits.window_start <= checked_at - INTERVAL '15 minutes'
      THEN checked_at ELSE limits.window_start END
  RETURNING attempts INTO request_count;

  RETURN request_count <= 5;
END;
$rate_limit$;

REVOKE ALL PRIVILEGES ON FUNCTION public.consume_lead_rate_limit(text)
  FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.consume_lead_rate_limit(text) TO service_role;

-- Refresh PostgREST after COMMIT; this does not invoke the function.
NOTIFY pgrst, 'reload schema';
COMMIT;
