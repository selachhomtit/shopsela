// One place for site-wide SEO values. Layout, sitemap, robots and JSON-LD all read from here.
export const siteConfig = {
  name: "Next RTK Shop",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Next RTK Shop is a practice store built with Next.js, RTK Query and Better Auth, with server-rendered SEO on every page.",
  keywords: ["Next.js", "SEO", "RTK Query", "e-commerce", "metadata", "mini shop"],
  locale: "en_US",
};

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://dummyjson.com";

// keep meta descriptions at a length search engines show in full
export function truncate(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : clean.slice(0, max - 1).trimEnd() + "…";
}
