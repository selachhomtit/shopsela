import type { MetadataRoute } from "next";
import { getAllProductSummaries } from "@/lib/products/get-product";
import { siteConfig } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProductSummaries().catch(() => []);
  const pages = ["", "/about", "/rtk/products", "/rtk/ishop-products"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const productPages = products.map((p) => ({
    url: `${siteConfig.url}/rtk/products/${p.id}`,
    lastModified: p.meta?.updatedAt ? new Date(p.meta.updatedAt) : undefined,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  return [...pages, ...productPages];
}
