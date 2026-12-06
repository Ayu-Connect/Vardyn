import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

try {
  const config = JSON.parse(readFileSync("wrangler.jsonc", "utf8"));
  const build = JSON.parse(readFileSync(".open-next/vardyn-build.json", "utf8"));
  if (build.origin !== config.vars.NEXT_PUBLIC_SITE_URL) throw new Error("Origin mismatch");
  const fallbacks = readFileSync(".open-next/cloudflare/next-env.mjs", "utf8");
  if (fallbacks !== "export const production = {};\nexport const development = {};\nexport const test = {};\n") {
    throw new Error("Local dotenv fallbacks must not be deployed");
  }
} catch {
  console.error("Deployment refused: run npm run cf:build with the same HTTPS origin as wrangler.jsonc. Local dotenv fallbacks must be empty.");
  process.exit(1);
}

const result = spawnSync(process.execPath, [
  resolve("node_modules/@opennextjs/cloudflare/dist/cli/index.js"),
  "deploy", ...process.argv.slice(2),
], { stdio: "inherit" });
process.exit(result.status ?? 1);
