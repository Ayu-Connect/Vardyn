import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { capabilities } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/capabilities",
    ...capabilities.filter((c) => c.id !== "aegis-ai").map((c) => c.path),
    "/industries",
    "/approach",
    "/work",
    "/labs",
    "/company",
    "/insights",
    "/aegis-ai",
    "/experience",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
