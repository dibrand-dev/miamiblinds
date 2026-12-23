import type { IconName } from "@/components/icon-paths";

export const NAV: { key: string; label: string; icon: IconName; cap?: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: "house" },
  { key: "inquiries", label: "Inquiries", icon: "mail" },
  { key: "projects", label: "Projects", icon: "pencil-ruler", cap: "Website content" },
  { key: "testimonials", label: "Testimonials", icon: "star" },
  { key: "videos", label: "Videos", icon: "youtube" },
  { key: "offer", label: "Featured offer", icon: "gem" },
  { key: "fabrics", label: "Roller Shade fabrics", icon: "sun" },
  { key: "colors", label: "Fabric colors", icon: "sun" },
  { key: "faqs", label: "FAQs", icon: "message-circle" },
  { key: "contact", label: "Contact and areas", icon: "map-pin" },
  { key: "seo", label: "SEO metadata", icon: "eye" },
];

export const hrefFor = (key: string) => (key === "dashboard" ? "/admin/" : `/admin/${key}/`);
