/** Contact form validation shared by the form (client) and /api/contact (server). No dependencies. */

export const PRODUCT_OPTIONS = [
  "Plantation Shutters",
  "Roller Shades",
  "Motorized Shades",
  "Blinds",
  "Not sure yet",
] as const;

/** Contact page: the full product list (10 pages) plus repairs. Also accepted by /api/contact. */
export const CONTACT_PAGE_PRODUCTS = [
  "Plantation Shutters",
  "Roller Shades",
  "Motorized Shades",
  "Zebra Shades",
  "Silhouettes",
  "Cellular Shades",
  "Roman Shades",
  "Sliding Fabric Panels",
  "Vertical Blinds",
  "Wood and Faux-Wood Blinds",
  "Repair",
] as const;

export const ALLOWED_PRODUCTS: readonly string[] = [...PRODUCT_OPTIONS, ...CONTACT_PAGE_PRODUCTS];

export type ContactInput = {
  name: string;
  phone: string;
  email: string;
  city: string;
  product: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name.trim()) e.name = "Please tell us your name.";
  else if (v.name.length > 120) e.name = "That name is too long.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) e.phone = "Please add a phone number so we can call you.";
  else if (digits.length < 10 || digits.length > 15) e.phone = "Please enter a valid phone number.";
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.city.length > 120) e.city = "That city name is too long.";
  if (v.message.length > 2000) e.message = "Please keep your message under 2,000 characters.";
  return e;
}
