import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const origin = process.env.NEXT_PUBLIC_SITE_URL;
try {
  const url = new URL(origin);
  if (url.protocol !== "https:" || url.origin !== origin || url.hostname === "localhost") {
    throw new Error("Invalid origin");
  }
} catch {
  console.error("Set NEXT_PUBLIC_SITE_URL to the exact public HTTPS origin before the Cloudflare build (no trailing slash).");
  process.exit(1);
}

const output = resolve(".open-next");
// OpenNext otherwise embeds local .env files as runtime fallbacks. Production
// credentials belong in Workers secrets, never in a generated source module.
function removeLocalEnvironmentFiles(directory) {
  if (!existsSync(directory)) return;
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) removeLocalEnvironmentFiles(path);
    else if (item.isFile() && (item.name === ".env" || item.name.startsWith(".env."))) rmSync(path);
  }
}

const result = spawnSync(process.execPath, [
  resolve("node_modules/@opennextjs/cloudflare/dist/cli/index.js"), "build",
], {
  stdio: "inherit",
  env: {
    ...process.env,
    // Defined empty values prevent Next's dotenv loader from using local secrets.
    SUPABASE_URL: "",
    SUPABASE_SERVICE_ROLE_KEY: "",
    LEAD_RATE_LIMIT_SECRET: "",
    LEAD_DEMO_MODE: "false",
  },
});

removeLocalEnvironmentFiles(output);
const envModule = join(output, "cloudflare", "next-env.mjs");
if (existsSync(envModule)) {
  writeFileSync(envModule, "export const production = {};\nexport const development = {};\nexport const test = {};\n");
}
if (result.error || result.status !== 0) {
  console.error("Cloudflare build did not complete.");
  process.exit(result.status || 1);
}
writeFileSync(join(output, "vardyn-build.json"), JSON.stringify({ origin }) + "\n");
console.log("Cloudflare build ready. Local dotenv fallbacks removed; configure Workers runtime secrets separately.");
