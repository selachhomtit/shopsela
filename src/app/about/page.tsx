import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/seo/site";

// Static SEO: plain `metadata` object, no data needed.
export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what Next RTK Shop is: a practice store for static and dynamic SEO with the Next.js Metadata API.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${siteConfig.name}`,
    description: "A practice store for static and dynamic SEO with Next.js.",
    url: "/about",
  },
};

const topics = [
  { title: "Static SEO", text: "Home and About use a fixed metadata object." },
  { title: "Dynamic SEO", text: "Every product page builds its title, description and share image from that product." },
  { title: "Crawler files", text: "robots.txt and sitemap.xml are generated from code." },
];

export default function AboutPage() {
  return (
    <main className="container mx-auto max-w-3xl space-y-8 px-4 py-12">
      <h1 className="text-4xl font-bold tracking-tight">About {siteConfig.name}</h1>
      <p className="text-lg text-muted-foreground">
        {siteConfig.name} is a classroom project. It shows how a Next.js store tells
        search engines and social apps what each page is about. Products come from a
        public demo API, so nothing here is for sale.
      </p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {topics.map((t) => (
          <li key={t.title} className="rounded-xl border p-4">
            <h2 className="text-lg font-semibold">{t.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
          </li>
        ))}
      </ul>
      <Link href="/rtk/products" className="inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
        Browse products
      </Link>
    </main>
  );
}
