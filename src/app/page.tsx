import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products/get-product";
import { siteConfig } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: { absolute: "Next RTK Shop | Products with Next.js and RTK Query" },
  description:
    "Home page of the Next RTK Shop demo: products, RTK Query and server-rendered SEO.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const featured = await getFeaturedProducts();

  return (
    <div className="container mx-auto space-y-16 px-4 py-12">
      {/* hero */}
      <section className="space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Welcome to {siteConfig.name}
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          A mini website for practice. Browse products, try the data table, log in
          with Google or GitHub, and check the SEO files.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/rtk/products"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Browse products
          </Link>
          <Link
            href="/rtk/ishop-products"
            className="rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-accent"
          >
            Open iShop table
          </Link>
        </div>
      </section>

      {/* featured products (server-rendered, links to the SEO detail pages) */}
      {featured.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Featured products</h2>
            <Link href="/rtk/products" className="text-sm font-medium underline">
              View all
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/rtk/products/${product.id}`}
                  className="block h-full rounded-xl border p-4 transition hover:shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    width={200}
                    height={200}
                    className="mx-auto h-40 w-full object-contain"
                  />
                  <p className="mt-3 text-xs text-muted-foreground capitalize">
                    {product.category}
                  </p>
                  <h3 className="line-clamp-1 font-semibold">{product.title}</h3>
                  <p className="font-medium">${product.price}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
