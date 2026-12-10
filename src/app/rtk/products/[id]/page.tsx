import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProductSummaries, getProduct } from "@/lib/products/get-product";
import { siteConfig, truncate } from "@/lib/seo/site";

type Props = { params: Promise<{ id: string }> };

// Build every product page ahead of time, so `params` is known at build.
export async function generateStaticParams() {
  const products = await getAllProductSummaries().catch(() => []);
  // Cache Components needs at least one result, so fall back to product 1 if the API is down.
  const ids = products.length ? products.slice(0, 30).map((p) => p.id) : [1];
  return ids.map((id) => ({ id: String(id) }));
}

// Dynamic SEO: title, description, canonical and share image come from the product.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) return { title: "Product not found", robots: { index: false } };

  const description = truncate(product.description);
  const url = `/rtk/products/${product.id}`;
  return {
    title: product.title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title: product.title, description, url },
    twitter: { card: "summary_large_image", title: product.title, description },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();

  const url = `${siteConfig.url}/rtk/products/${product.id}`;
  // Structured data: lets Google show price and stock in results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images?.length ? product.images : [product.thumbnail],
    category: product.category,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    url,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability:
        (product.stock ?? 0) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url,
    },
  };

  return (
    <main className="container mx-auto max-w-4xl space-y-8 px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/rtk/products" className="hover:underline">Products</Link> / {product.title}
      </nav>
      <div className="grid gap-8 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.thumbnail} alt={product.title} width={400} height={400} className="w-full rounded-xl border object-contain" />
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-muted-foreground">{product.description}</p>
          <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {product.brand && (<><dt className="text-muted-foreground">Brand</dt><dd>{product.brand}</dd></>)}
            <dt className="text-muted-foreground">In stock</dt><dd>{product.stock ?? 0}</dd>
            {product.rating !== undefined && (<><dt className="text-muted-foreground">Rating</dt><dd>{product.rating} / 5</dd></>)}
            {product.discountPercentage !== undefined && (<><dt className="text-muted-foreground">Discount</dt><dd>{product.discountPercentage}%</dd></>)}
          </dl>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
