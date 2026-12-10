import Link from "next/link";
import { siteSections } from "@/lib/site-links";
import { siteConfig } from "@/lib/seo/site";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="container mx-auto grid gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <p className="font-bold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">
            A mini website for practising Next.js, RTK Query, Better Auth and SEO.
          </p>
        </div>
        {siteSections.map((section) => (
          <div key={section.title} className="space-y-2">
            <p className="text-sm font-semibold">{section.title}</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {section.links.map((link) => (
                <li key={link.href}>
                  {link.href.includes(".") || link.href === "/opengraph-image" ? (
                    <a href={link.href} className="hover:text-foreground hover:underline">
                      {link.title}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-foreground hover:underline">
                      {link.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
