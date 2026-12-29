import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suncrestroadside.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/services", "/reviews", "/privacy", "/terms"].map((p) => ({
    url: `${base}${p || "/"}`,
    lastModified: now,
  }));
}
