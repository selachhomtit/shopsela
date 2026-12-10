import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/products/get-product";
import { siteConfig } from "@/lib/seo/site";

export const alt = "Product details";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#faf9f5", color: "#1f1e1d" }}>
        <div style={{ fontSize: 32, color: "#6b6a68", textTransform: "capitalize" }}>{product?.category ?? "Product"}</div>
        <div style={{ fontSize: 80, fontWeight: 700, marginTop: 12 }}>{product?.title ?? "Product not found"}</div>
        {product && <div style={{ fontSize: 48, marginTop: 24 }}>${product.price.toFixed(2)}</div>}
        <div style={{ fontSize: 28, marginTop: 48, color: "#6b6a68" }}>{siteConfig.name}</div>
      </div>
    ),
    size
  );
}
