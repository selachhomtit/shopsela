import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#faf9f5", color: "#1f1e1d" }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#6b6a68" }}>Products, RTK Query and server-rendered SEO</div>
      </div>
    ),
    size
  );
}
