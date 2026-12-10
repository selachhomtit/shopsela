import Link from "next/link";
import { mainNav } from "@/lib/site-links";
import { siteConfig } from "@/lib/seo/site";
import AuthLinks from "./AuthLinks";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center gap-6 px-4">
        <Link href="/" className="shrink-0 text-lg font-bold">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="flex flex-1 items-center gap-1 overflow-x-auto">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <AuthLinks />
      </div>
    </header>
  );
}
