import { SITE_URL } from "@/config/site";
import { AREAS } from "@/content/areas";

/**
 * The 19 public URLs. Source of truth for routes, sitemap and canonicals.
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
  { slug: "cellular-shades", name: "Cellular Shades" },
  { slug: "roman-shades", name: "Roman Shades" },
  { slug: "wood-faux-wood-blinds", name: "Wood and Faux-Wood Blinds" },
] as const;

export const COUNTIES = [
  { slug: "miami-dade", name: "Miami-Dade County" },
  { slug: "broward", name: "Broward County" },
  { slug: "palm-beach", name: "Palm Beach County" },
] as const;

/** Room filters of /projects/ (same as Projects.dc.html). */
export const ROOMS = [
  { slug: "living-rooms", name: "Living Rooms" },
  { slug: "bedrooms", name: "Bedrooms" },
  { slug: "dining-rooms", name: "Dining Rooms" },
  { slug: "kitchens", name: "Kitchens" },
  { slug: "bathrooms", name: "Bathrooms" },
  { slug: "laundry-rooms", name: "Laundry Rooms" },
  { slug: "garages", name: "Garages" },
  { slug: "home-offices", name: "Home Offices" },
  { slug: "kids-rooms", name: "Kids Rooms" },
] as const;

/** Titles and descriptions that differ from the "<name> in South Florida" pattern (from the Design pages). */
const PRODUCT_COPY: Record<string, { title: string; description: string }> = {
  "plantation-shutters": {
    title: "Custom Plantation Shutters in South Florida",
    description:
      "Custom plantation shutters for Miami-Dade, Broward and Palm Beach homes. Free in-home consultation, precise measuring and installation by our team.",
  },
  "roller-shades": {
    title: "Custom Roller Shades in South Florida",
    description:
      "Custom roller shades for Miami-Dade, Broward and Palm Beach homes. Sheer, light-filtering or blackout fabrics, manual or motorized, installed by our team.",
  },
  "zebra-shades": {
    title: "Custom Zebra Shades in South Florida",
    description:
      "Custom zebra shades with alternating sheer and solid bands for homes in Miami-Dade, Broward and Palm Beach. Free in-home consultation and installation.",
  },
  "cellular-shades": {
    title: "Custom Cellular Shades in South Florida",
    description:
      "Custom cellular (honeycomb) shades for homes in Miami-Dade, Broward and Palm Beach. Soft, clean look, measured and installed by our own team.",
  },
  "roman-shades": {
    title: "Custom Roman Shades in South Florida",
    description:
      "Custom Roman shades in soft and woven fabrics for homes in Miami-Dade, Broward and Palm Beach. Free in-home consultation and expert installation.",
  },
  "motorized-shades": {
    title: "Custom Motorized Shades in South Florida",
    description:
      "Custom motorized shades for Miami-Dade, Broward and Palm Beach homes. Control them by remote, phone or voice, installed by our own team.",
  },
  "wood-faux-wood-blinds": {
    title: "Wood and Faux-Wood Blinds in South Florida",
    description:
      "Custom wood and faux-wood blinds for homes in Miami-Dade, Broward and Palm Beach. Classic horizontal slats with precise tilt control, installed by our own team.",
  },
};

const productRoutes: RouteDef[] = PRODUCT_PAGES.map((p) => ({
  path: `/${p.slug}/`,
  name: p.name,
  title: PRODUCT_COPY[p.slug]?.title ?? `${p.name} in South Florida`,
  description:
    PRODUCT_COPY[p.slug]?.description ??
    `Custom ${p.name.toLowerCase()} for homes in Miami-Dade, Broward and Palm Beach. Free in-home consultation, precise measuring and installation by our own team.`,
  indexable: true,
}));

const countyRoutes: RouteDef[] = COUNTIES.map((c) => {
  const a = AREAS.find((x) => x.slug === c.slug);
  const cities = a ? a.cities : [];
  return {
    path: `/service-areas/${c.slug}/`,
    name: c.name,
    title: `Custom Shutters and Shades in ${a ? a.full : c.name}`,
    description: `Custom shutters, shades and blinds in ${a ? a.full : c.name}, including ${cities[0]}, ${cities[1]} and ${cities[2]}. Free in-home consultation and installation by our own team.`,
    indexable: true,
  };
});

export const STATIC_ROUTES: RouteDef[] = [
  {
    path: "/",
    name: "Home",
    title: "Miami Blinds | Custom Shutters & Shades in South Florida",
    description:
      "Custom plantation shutters, roller, zebra and motorized shades, and blinds in Miami-Dade, Broward and Palm Beach. Free in-home consultation.",
    indexable: true,
    skipTitleTemplate: true,
  },
  {
    path: "/products/",
    name: "Products",
    title: "Custom Window Treatments in South Florida",
    description:
      "Plantation shutters, shades and blinds custom made and installed in Miami-Dade, Broward and Palm Beach. Book a free in-home consultation.",
    indexable: true,
  },
  ...productRoutes,
  {
    path: "/projects/",
    name: "Projects",
    title: "Our Work: Window Treatment Projects Across South Florida",
    description:
      "Browse window treatment projects by room and product across Miami-Dade, Broward and Palm Beach, installed by Miami Blinds.",
    indexable: true,
  },
  {
    path: "/about/",
    name: "About",
    title: "About Us",
    description:
      "Miami Blinds measures, makes and installs custom shutters, shades and blinds in Miami-Dade, Broward and Palm Beach. Meet the team behind the work.",
    indexable: true,
  },
  {
    path: "/service-areas/",
    name: "Service Areas",
    title: "Areas We Serve in South Florida",
    description:
      "Miami Blinds installs custom shutters, shades and blinds in Miami-Dade, Broward and Palm Beach counties. See the cities we serve.",
    indexable: true,
  },
  ...countyRoutes,
  {
    path: "/contact/",
    name: "Contact",
    title: "Contact Miami Blinds: Book Your Free In-Home Consultation",
    description:
      "Request a free in-home consultation for custom shutters, shades and blinds in Miami-Dade, Broward and Palm Beach. Call, WhatsApp or send the form.",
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
    description: "Read the Privacy Policy for the Miami Blinds website.",
    indexable: true,
  },
  {
    path: "/terms-of-use/",
    name: "Terms of Use",
    title: "Terms of Use",
    description: "Read the Terms of Use for the Miami Blinds website.",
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
