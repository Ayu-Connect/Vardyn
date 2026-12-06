import { createHash, createHmac } from "node:crypto";
import { leadSchema, type Lead } from "./schema";

export type LeadEnvironment = {
  NODE_ENV?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  LEAD_RATE_LIMIT_SECRET?: string;
  LEAD_DEMO_MODE?: string;
};

type GatewayResult = { error: unknown | null; data?: unknown };
export interface LeadGateway {
  rateLimit(key: string): Promise<GatewayResult>;
  insert(lead: Lead, requestId: string): Promise<GatewayResult>;
}

type Dependencies = {
  env: LeadEnvironment;
  gateway: () => Promise<LeadGateway>;
  now?: () => number;
};
const windowMs = 15 * 60 * 1000;
const maxRequests = 5;
const localWindows = new Map<string, { count: number; until: number }>();

export function clearLeadLimitsForTests() {
  localWindows.clear();
}

function json(
  status: number,
  body: Record<string, unknown>,
  extraHeaders: Record<string, string> = {},
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

export function validateLeadEnvironment(env: LeadEnvironment): string | null {
  if (
    !env.NEXT_PUBLIC_SITE_URL ||
    !env.SUPABASE_URL ||
    !env.SUPABASE_SERVICE_ROLE_KEY ||
    !env.LEAD_RATE_LIMIT_SECRET
  )
    return "Lead storage is not configured.";
  try {
    const site = new URL(env.NEXT_PUBLIC_SITE_URL);
    const database = new URL(env.SUPABASE_URL);
    if (site.protocol !== "https:" && env.NODE_ENV === "production")
      return "Production site must use HTTPS.";
    if (database.protocol !== "https:") return "Database must use HTTPS.";
    if (
      env.SUPABASE_SERVICE_ROLE_KEY.length < 20 ||
      env.LEAD_RATE_LIMIT_SECRET.length < 32
    )
      return "Lead credentials are not valid.";
    return null;
  } catch {
    return "Lead URLs are not valid.";
  }
}

function localLimit(key: string, now: number) {
  // Defense in depth only; the database RPC below enforces the cross-instance limit.
  for (const [savedKey, value] of localWindows)
    if (value.until <= now) localWindows.delete(savedKey);
  if (localWindows.size >= 10000) return false;
  const current = localWindows.get(key);
  if (!current) {
    localWindows.set(key, { count: 1, until: now + windowMs });
    return true;
  }
  current.count += 1;
  return current.count <= maxRequests;
}

export function createLeadHandler({
  env,
  gateway,
  now = Date.now,
}: Dependencies) {
  return async function handleLead(request: Request): Promise<Response> {
    // Fail closed before reading personal data when production delivery is disabled.
    // A framework's internal request URL may differ from the public origin; it must
    // never substitute for the explicitly configured production site origin.
    if (env.NODE_ENV === "production" && validateLeadEnvironment(env)) {
      return json(503, {
        error:
          "Consultation delivery is not configured. Your details have not been sent or saved. Please try again later.",
      });
    }
    const timestamp = now();
    const origin = request.headers.get("origin");
    let expectedOrigin: string;
    try {
      expectedOrigin = new URL(env.NEXT_PUBLIC_SITE_URL || request.url).origin;
    } catch {
      return json(503, {
        error:
          "Consultation delivery is not configured. Please try again later.",
      });
    }
    if (!origin || origin !== expectedOrigin)
      return json(403, {
        error: "Submit this form from the Vardyn Labs website.",
      });
    if (
      !request.headers
        .get("content-type")
        ?.toLowerCase()
        .startsWith("application/json")
    )
      return json(415, { error: "Send a JSON submission." });
    const length = Number(request.headers.get("content-length"));
    if (Number.isFinite(length) && length > 20000)
      return json(413, { error: "The submission is too large." });
    let raw: string;
    try {
      // Bound the stream too: Content-Length is not a trustworthy size limit.
      const reader = request.body?.getReader();
      if (!reader) return json(400, { error: "The submission is empty." });
      const chunks: Uint8Array[] = [];
      let bytes = 0;
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        bytes += chunk.value.byteLength;
        if (bytes > 20000) {
          await reader.cancel();
          return json(413, { error: "The submission is too large." });
        }
        chunks.push(chunk.value);
      }
      raw = Buffer.concat(chunks).toString("utf8");
    } catch {
      return json(400, { error: "The submission could not be read." });
    }
    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      return json(400, { error: "The submission is not valid JSON." });
    }
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success)
      return json(400, {
        error: "Check the highlighted fields.",
        fields: Object.fromEntries(
          parsed.error.issues.map((issue) => [
            String(issue.path[0] ?? "form"),
            issue.message,
          ]),
        ),
      });
    const lead = parsed.data;
    if (
      timestamp - lead.startedAt < 1500 ||
      timestamp - lead.startedAt > 24 * 60 * 60 * 1000
    )
      return json(400, {
        error:
          "Please take a moment to review the form, or refresh it if your session expired.",
      });
    const localKey = createHash("sha256").update(lead.email).digest("hex");
    if (!localLimit(localKey, timestamp))
      return json(
        429,
        { error: "Too many attempts. Please try again in 15 minutes." },
        { "Retry-After": "900" },
      );
    if (env.NODE_ENV === "development" && env.LEAD_DEMO_MODE === "true") {
      return json(200, {
        mode: "demo",
        persisted: false,
        message: "Development demonstration only. Nothing was sent or saved.",
      });
    }
    if (validateLeadEnvironment(env))
      return json(503, {
        error:
          "Consultation delivery is not configured. Your details have not been sent or saved. Please try again later.",
      });
    try {
      const client = await gateway();
      // Email hashes are keyed to prevent dictionary reversal; no raw address enters rate-limit storage.
      const key = createHmac("sha256", env.LEAD_RATE_LIMIT_SECRET!)
        .update(lead.email)
        .digest("hex");
      const limit = await client.rateLimit(key);
      if (limit.error)
        return json(503, {
          error:
            "Consultation delivery is temporarily unavailable. Your details have not been saved.",
        });
      if (limit.data !== true)
        return json(
          429,
          { error: "Too many attempts. Please try again in 15 minutes." },
          { "Retry-After": "900" },
        );
      const requestId = crypto.randomUUID();
      const saved = await client.insert(lead, requestId);
      if (saved.error)
        return json(503, {
          error:
            "Your consultation could not be saved. Please try again later.",
        });
      return json(201, {
        mode: "live",
        persisted: true,
        reference: requestId,
        message: "Your consultation request has been received.",
      });
    } catch {
      // Do not log payloads or provider errors: both may include personal details.
      return json(503, {
        error:
          "Consultation delivery is temporarily unavailable. Please try again later.",
      });
    }
  };
}
