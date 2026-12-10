import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/seo/site";
import type { Product } from "@/lib/products/product-type";

// Cached on the server, so generateMetadata() and the page share one request
// and the title / description are already in the HTML that crawlers get.
export async function getProduct(id: number): Promise<Product | null> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) return null;
    return (await res.json()) as Product;
  } catch {
    return null;
  }
}

type ProductSummary = { id: number; meta?: { updatedAt?: string } };

// ids (+ last update time) of every product, used by sitemap.xml and generateStaticParams
export async function getAllProductSummaries(): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(`${API_URL}/products?limit=0&select=id,meta`);
    if (!res.ok) return [];
    const data = (await res.json()) as { products: ProductSummary[] };
    return data.products;
  } catch {
    return [];
  }
}

export type FeaturedProduct = {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
};

// a few products for the home page
export async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(
      `${API_URL}/products?limit=4&select=id,title,price,category,thumbnail`
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { products: FeaturedProduct[] };
    return data.products;
  } catch {
    return [];
  }
}
