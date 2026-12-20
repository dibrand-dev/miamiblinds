import { SITE_URL } from "@/config/site";

/**
 * The 22 public URLs. Source of truth for routes, sitemap and canonicals.
 * Titles and descriptions here are DRAFTS: final copy comes from the SEO
 * screen of the admin panel (Claude Design: Admin SEO) once the panel exists.
 */

export type RouteDef = {
  path: string; // always with leading and trailing slash
  name: string;
  title: string;
  description: string;
  indexable: boolean;
  /** When true, the title already contains the brand and skips the template. */
  skipTitleTemplate?: boolean;
};

export const PRODUCT_PAGES = [
  { slug: "plantation-shutters", name: "Plantation Shutters" },
  { slug: "roller-shades", name: "Roller Shades" },
  { slug: "motorized-shades", name: "Motorized Shades" },
  { slug: "zebra-shades", name: "Zebra Shades" },
  { slug: "silhouettes", name: "Silhouettes" },
  { slug: "cellular-shades", name: "Cellular Shades" },
  { slug: "roman-shades", name: "Roman Shades" },
  { slug: "sliding-fabric-panels", name: "Sliding Fabric Panels" },
  { slug: "vertical-blinds", name: "Vertical Blinds" },
  { slug: "wood-faux-wood-blinds", name: "Wood and Faux-Wood Blinds" },
] as const;

export const COUNTIES = [
  { slug: "miami-dade", name: "Miami-Dade County" },
  { slug: "broward", name: "Broward County" },
  { slug: "palm-beach", name: "Palm Beach County" },
] as const;

/** Room filters of /projects/. TODO: verify slugs against Projects.dc.html when that page is built. */
export const ROOMS = [
  { slug: "living-rooms", name: "Living Rooms" },
  { slug: "bedrooms", name: "Bedrooms" },
  { slug: "kitchens", name: "Kitchens" },
  { slug: "dining-rooms", name: "Dining Rooms" },
  { slug: "media-rooms", name: "Media Rooms" },
] as const;

const productRoutes: RouteDef[] = PRODUCT_PAGES.map((p) => ({
  path: `/${p.slug}/`,
  name: p.name,
  title: `${p.name} in South Florida`,
  description: `${p.name} by Miami Blinds. Free in-home consultation in Miami-Dade, Broward and Palm Beach counties.`,
  indexable: true,
}));

const countyRoutes: RouteDef[] = COUNTIES.map((c) => ({
  path: `/service-areas/${c.slug}/`,
  name: c.name,
  title: `Custom Shutters and Shades in ${c.name}`,
  description: `Custom shutters, shades and blinds in ${c.name}. Free in-home consultation from Miami Blinds.`,
  indexable: true,
}));

export const STATIC_ROUTES: RouteDef[] = [
  {
    path: "/",
    name: "Home",
    title: "Miami Blinds | Custom Shutters & Shades in South Florida",
    description:
      "Custom plantation shutters, roller shades, motorized shades and blinds in Miami-Dade, Broward and Palm Beach counties.",
    indexable: true,
    skipTitleTemplate: true,
  },
  {
    path: "/products/",
    name: "Products",
    title: "Custom Window Treatments",
    description: "Shutters, shades and blinds made to measure for South Florida homes.",
    indexable: true,
  },
  ...productRoutes,
  {
    path: "/projects/",
    name: "Projects",
    title: "Our Projects",
    description: "Recent shutter, shade and blind installations across South Florida.",
    indexable: true,
  },
  {
    path: "/about/",
    name: "About",
    title: "About Miami Blinds",
    description: "Meet the owner and installer behind Miami Blinds in Coral Springs.",
    indexable: true,
  },
  {
    path: "/service-areas/",
    name: "Service Areas",
    title: "Service Areas",
    description: "Miami Blinds serves Miami-Dade, Broward and Palm Beach counties.",
    indexable: true,
  },
  ...countyRoutes,
  {
    path: "/contact/",
    name: "Contact",
    title: "Contact and Free Consultation",
    description: "Request a free in-home consultation from Miami Blinds.",
    indexable: true,
  },
  {
    path: "/thank-you/",
    name: "Thank You",
    title: "Thank You",
    description: "Your request was received.",
    indexable: false,
  },
  {
    path: "/privacy-policy/",
    name: "Privacy Policy",
    title: "Privacy Policy",
    description: "How Miami Blinds handles your information.",
    indexable: true,
  },
  {
    path: "/terms-of-use/",
    name: "Terms of Use",
    title: "Terms of Use",
    description: "Terms for using the Miami Blinds website.",
    indexable: true,
  },
];

export function findRoute(path: string): RouteDef {
  const route = STATIC_ROUTES.find((r) => r.path === path);
  if (!route) throw new Error(`Unknown route: ${path}`);
  return route;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
