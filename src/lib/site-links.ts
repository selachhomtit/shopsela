// One list of every page in the mini website.
// The header, the footer and the home page all read from here,
// so when you add a page you only add it once.

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/rtk/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/rtk/ishop-products", label: "iShop Table" },
  { href: "/counter", label: "Counter" },
];

export type SiteLink = { href: string; title: string; description: string };

export const siteSections: { title: string; links: SiteLink[] }[] = [
  {
    title: "Shop",
    links: [
      { href: "/about", title: "About", description: "Static SEO page with a fixed metadata object." },
      {
        href: "/rtk/products",
        title: "Products",
        description: "Product list with add, update and delete (RTK Query mutations).",
      },
      {
        href: "/rtk/products/1",
        title: "Product details",
        description:
          "Server-rendered page with dynamic SEO. Change the number in the URL to open another product.",
      },
      {
        href: "/rtk/ishop-products",
        title: "iShop table",
        description: "shadcn Data Table with sorting, filtering and server pagination.",
      },
      {
        href: "/counter",
        title: "Counter and cart",
        description: "Redux Toolkit counter and shopping cart practice.",
      },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", title: "Login", description: "Email, Google or GitHub login with Better Auth." },
      { href: "/register", title: "Register", description: "Create a new account." },
      { href: "/profile", title: "Profile", description: "Your account page (login first)." },
    ],
  },
  {
    title: "SEO files",
    links: [
      { href: "/robots.txt", title: "robots.txt", description: "Tells search engines what they may crawl." },
      { href: "/sitemap.xml", title: "sitemap.xml", description: "Every page and product URL for search engines." },
      { href: "/opengraph-image", title: "Share image", description: "Default image shown when the site is shared." },
    ],
  },
];
