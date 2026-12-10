import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import StoreProvider from "./StoreProvider";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { siteConfig } from "@/lib/seo/site";
import "./globals.css";
import "./fonts.css"; // must come after globals.css so it wins

const sans = Inter({ variable: "--font-body", subsets: ["latin"] });
const serif = Newsreader({ variable: "--font-heading", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });

// Static SEO: default metadata for every page.
// Pages override it with their own `metadata` / `generateMetadata`.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={null}>
          <StoreProvider>
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
