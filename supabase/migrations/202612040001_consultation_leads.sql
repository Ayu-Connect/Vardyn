-- Apply in your own Supabase project. No anonymous browser access is granted.
create table if not exists public.consultation_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  consent_version text not null
);
alter table public.consultation_leads enable row level security;
revoke all on public.consultation_leads from anon, authenticated;
grant insert on public.consultation_leads to service_role;

create table if not exists public.lead_rate_limits (
  key text primary key check (length(key) = 64),
  window_start timestamptz not null,
  attempts integer not null
);
alter table public.lead_rate_limits enable row level security;
create index if not exists lead_rate_limits_window_start_idx on public.lead_rate_limits(window_start);
revoke all on public.lead_rate_limits from anon, authenticated;

-- One atomic statement serializes concurrent requests across serverless instances.
create or replace function public.consume_lead_rate_limit(p_key text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare request_count integer;
begin
  if p_key !~ '^[0-9a-f]{64}$' then return false; end if;
  delete from public.lead_rate_limits where window_start < now() - interval '1 day';
  insert into public.lead_rate_limits(key, window_start, attempts)
  values (p_key, now(), 1)
  on conflict (key) do update set
    attempts = case when lead_rate_limits.window_start < now() - interval '15 minutes' then 1 else lead_rate_limits.attempts + 1 end,
    window_start = case when lead_rate_limits.window_start < now() - interval '15 minutes' then now() else lead_rate_limits.window_start end
  returning attempts into request_count;
  return request_count <= 5;
end;
$$;
revoke all on function public.consume_lead_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_lead_rate_limit(text) to service_role;
