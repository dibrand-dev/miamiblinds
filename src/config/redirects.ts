/**
 * 301 redirects from the old WordPress site (www.miamiblindsonline.com).
 * Source of truth: project doc "mapa-redirecciones-miami-blinds".
 * Sources are written WITHOUT trailing slash: with trailingSlash enabled
 * Next matches both forms. Destinations always end with a slash.
 * Pages that keep their URL need no entry. wp-admin, wp-login.php and
 * xmlrpc.php are intentionally not redirected (they fall to 404).
 */

export type RedirectDef = { source: string; destination: string; note: string };

export const redirects: RedirectDef[] = [
  { source: "/silhouettes", destination: "/products/", note: "Product discontinued" },
  { source: "/sliding-fabric-panels", destination: "/products/", note: "Product discontinued" },
  { source: "/vertical-blinds", destination: "/products/", note: "Product discontinued" },
  { source: "/projects/silhouettes", destination: "/projects/", note: "Product discontinued" },
  { source: "/projects/sliding-fabric-panels", destination: "/projects/", note: "Product discontinued" },
  { source: "/projects/vertical-blinds", destination: "/projects/", note: "Product discontinued" },
  { source: "/our-products", destination: "/products/", note: "Safe" },
  { source: "/roller-sun-screen-shades-black-out-shades", destination: "/roller-shades/", note: "Safe" },
  { source: "/motorization-offered-in-most-of-our-products", destination: "/motorized-shades/", note: "Safe" },
  { source: "/wood-or-faux-wood-horizontal-blinds", destination: "/wood-faux-wood-blinds/", note: "Safe" },
  { source: "/photo-gallery", destination: "/projects/", note: "Safe" },
  { source: "/contact-us", destination: "/contact/", note: "Safe" },
  { source: "/thanks", destination: "/thank-you/", note: "Review with the Analytics conversion (note 1 of the map)" },
  { source: "/miami-blinds", destination: "/", note: "Review: almost empty 2018 page" },
  { source: "/category/product", destination: "/products/", note: "Safe: WordPress archive" },
  { source: "/sitemap.html", destination: "/sitemap.xml", note: "Old HTML sitemap" },
  { source: "/sitemap-misc.html", destination: "/sitemap.xml", note: "Old HTML sitemap" },
  { source: "/category-sitemap.html", destination: "/sitemap.xml", note: "Old HTML sitemap" },
  { source: "/post-sitemap.html", destination: "/sitemap.xml", note: "Old HTML sitemap" },
  { source: "/page-sitemap.html", destination: "/sitemap.xml", note: "Old HTML sitemap" },
  { source: "/page-sitemap.xml", destination: "/sitemap.xml", note: "Old XML sitemap, avoids Search Console errors" },
  { source: "/post-sitemap.xml", destination: "/sitemap.xml", note: "Old XML sitemap" },
  { source: "/category-sitemap.xml", destination: "/sitemap.xml", note: "Old XML sitemap" },
  { source: "/sitemap-misc.xml", destination: "/sitemap.xml", note: "Old XML sitemap" },
  { source: "/wp-sitemap.xml", destination: "/sitemap.xml", note: "Old XML sitemap" },
];
