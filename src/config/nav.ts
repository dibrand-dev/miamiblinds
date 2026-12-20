/** Navigation data shared by the header and the footer (single source: keep both in sync here). */

export const PRODUCT_GROUPS = [
  {
    label: "Shutters and Blinds",
    links: [
      { label: "Plantation Shutters", href: "/plantation-shutters/" },
      { label: "Wood and Faux-Wood Blinds", href: "/wood-faux-wood-blinds/" },
      { label: "Vertical Blinds", href: "/vertical-blinds/" },
    ],
  },
  {
    label: "Shades",
    links: [
      { label: "Roller Shades", href: "/roller-shades/" },
      { label: "Zebra Shades", href: "/zebra-shades/" },
      { label: "Silhouettes", href: "/silhouettes/" },
      { label: "Cellular Shades", href: "/cellular-shades/" },
      { label: "Roman Shades", href: "/roman-shades/" },
      { label: "Sliding Fabric Panels", href: "/sliding-fabric-panels/" },
      { label: "Motorized Shades", href: "/motorized-shades/" },
    ],
  },
] as const;

export const FOOTER_PRODUCTS: { label: string; href: string }[] = PRODUCT_GROUPS.flatMap((g) => [...g.links]);

export const FOOTER_COMPANY = [
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "Service Areas", href: "/service-areas/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms-of-use/" },
] as const;

export const FOOTER_COUNTIES = [
  { label: "Miami-Dade County", href: "/service-areas/miami-dade/" },
  { label: "Broward County", href: "/service-areas/broward/" },
  { label: "Palm Beach County", href: "/service-areas/palm-beach/" },
] as const;

/** Which main-nav item is current for a given path. */
export type NavKey = "products" | "projects" | "about" | "contact" | "";

const PRODUCT_PATHS = [
  "/products/",
  ...FOOTER_PRODUCTS.map((l) => l.href),
];

export function currentNav(pathname: string): NavKey {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";
  if (PRODUCT_PATHS.includes(p)) return "products";
  if (p.startsWith("/projects/")) return "projects";
  if (p.startsWith("/about/")) return "about";
  if (p.startsWith("/contact/")) return "contact";
  return "";
}
