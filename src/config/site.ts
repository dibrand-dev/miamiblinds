/**
 * Single source of truth for business data shown across the site.
 * Never duplicate these values in components (the Claude Design prototypes
 * repeat them per file; the real site reads them from here).
 */

export const SITE_NAME = "Miami Blinds";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.miamiblindsonline.com"
).replace(/\/$/, "");

/** The site is only indexable after the cutover. Until then: noindex everywhere. */
export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === "true";

/**
 * Google Analytics 4 measurement ID (public). Only loaded when the site is live (SITE_INDEXABLE),
 * so test and preview visits never reach the property.
 */
export const GA_ID = SITE_INDEXABLE ? (process.env.NEXT_PUBLIC_GA_ID ?? "G-H2MFPK7CCW") : "";

/**
 * Google Ads conversion for the contact form (inherited from the previous site; unverified until a campaign runs).
 * Ready to use: it only counts when Google Ads has campaigns. To turn it off set NEXT_PUBLIC_ADS_ID to an empty value.
 */
export const ADS_ID = SITE_INDEXABLE ? (process.env.NEXT_PUBLIC_ADS_ID ?? "AW-784459581") : "";
export const ADS_LABEL = process.env.NEXT_PUBLIC_ADS_LABEL ?? "Xw5lCMm774sBEL3Oh_YC";

export const PHONE_DISPLAY = "(954) 675-5396";
export const PHONE_TEL = "tel:+19546755396";
export const PHONE_SCHEMA = "+1-954-675-5396";
export const WHATSAPP_URL = "https://wa.me/19546755396";
export const WHATSAPP_LABEL = "Chat with Miami Blinds on WhatsApp";

export const EMAIL = "info@miamiblindsonline.com";

/** Only the city is shown. The street address is intentionally not published. */
export const LOCATION = "Coral Springs, FL";

export const HOURS = [
  { label: "Monday to Friday", opens: "9:00 AM", closes: "7:00 PM" },
  { label: "Saturday", opens: "9:00 AM", closes: "12:00 PM" },
  { label: "Sunday", opens: null, closes: null },
] as const;

export const SOCIAL = {
  instagram: "https://www.instagram.com/miamiblinds/",
  facebook: "https://www.facebook.com/miamiblinds",
  tiktok: "https://www.tiktok.com/@miamiblinds",
  youtube: "https://www.youtube.com/@miamiblindsonline",
} as const;

export const YOUTUBE_CHANNEL_ID = "UC7PS0rQjNXjWhIHm3gVJzBQ";

/** Short link that opens the "write a review" form on Google. */
export const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CY88m1o-ML_xEBE/review";

/** Public Google Maps listing. Replace with the short review link when the client provides it. */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Miami+Blinds/@26.2225401,-80.9025162,9z/data=!4m8!3m7!1s0x88d91b8d0ef066a5:0xf1bf303e5a9b3c8f!8m2!3d26.2240445!4d-80.2430585!9m1!1b1!16s%2Fg%2F11g4g5txkd";

/**
 * Google rating shown next to the testimonials. Fill in with the real figures from the
 * Google Business Profile (for example { value: 4.9, count: 87 }). While null, nothing is shown.
 * Not used in JSON-LD: Google does not allow self-served review markup for a business.
 */
export const GOOGLE_RATING: { value: number; count: number } | null = { value: 4.9, count: 72 };

export const DIBRAND_CREDIT = {
  label: "Website by Dibrand",
  href: "https://www.dibrand.co/",
} as const;
