import { createClient } from "@supabase/supabase-js";
import { createLeadHandler } from "@/lib/leads/handler";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = createLeadHandler({
  env: process.env,
  gateway: async () => {
    const client = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      },
    );
    return {
      rateLimit: async (key) =>
        client.rpc("consume_lead_rate_limit", { p_key: key }),
      insert: async (lead, requestId) => {
        const { website: _honeypot, startedAt: _startedAt, ...details } = lead;
        void _honeypot;
        void _startedAt;
        return client
          .from("consultation_leads")
          .insert({ id: requestId, details, consent_version: "2026-12-04" });
      },
    };
  },
});
