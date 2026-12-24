import type { IconName } from "@/components/icon-paths";

/** Names, URLs and one-line descriptions of the 7 product pages (same as Products.dc.html). */
export const CATALOG = {
  "Plantation Shutters": { href: "/plantation-shutters/", text: "Timeless architecture for every window, with precise light control.", img: "/images/products/plantation-shutters-arched-windows.jpg" as string | null, alt: "White plantation shutters on a row of arched windows in a living room" },
  "Roller Shades": { href: "/roller-shades/", text: "Clean lines that cut glare and heat while keeping your view.", img: "/images/products/roller-shades-bathroom-windows.jpg" as string | null, alt: "Light-filtering roller shades on two bathroom windows beside a freestanding tub" },
  "Motorized Shades": { href: "/motorized-shades/", text: "Light and privacy at the touch of a button, a phone or your voice.", img: "/images/products/motorized-shades-sliding-doors-waterfront.jpg" as string | null, alt: "Sheer motorized shades over sliding glass doors in a living room with a waterfront view" },
  "Zebra Shades": { href: "/zebra-shades/", text: "Alternating sheer and solid bands that you line up for the light and privacy you want.", img: "/images/products/zebra-shades-living-room.jpg" as string | null, alt: "Gray zebra shades with alternating sheer and solid bands in a living room" },
  "Cellular Shades": { href: "/cellular-shades/", text: "Honeycomb-shaped fabric cells in a clean, soft look.", img: "/images/products/cellular-shades-window-seat.jpg" as string | null, alt: "White cellular shades on corner windows next to a window seat with striped pillows" },
  "Roman Shades": { href: "/roman-shades/", text: "Soft fabric that folds into neat pleats as it rises.", img: "/images/products/woven-roman-shades-dining-nook.jpg" as string | null, alt: "Woven natural Roman shades over corner windows in a dining nook with a pool view" },
  "Wood and Faux-Wood Blinds": { href: "/wood-faux-wood-blinds/", text: "Wood and faux-wood classics with easy, precise tilt control.", img: "/images/products/wood-blinds-arched-window-office.jpg" as string | null, alt: "Wood blinds fitted to an arched window in a home office" },
} as const;

export type ProductName = keyof typeof CATALOG;

export const CITIES_LINE =
  "Miami, Miami Beach, Coral Gables, Aventura, Doral, Kendall, Homestead, Fort Lauderdale, Hollywood, Weston, Pembroke Pines, Coral Springs, Plantation, Pompano Beach, West Palm Beach, Boca Raton, Delray Beach, Boynton Beach, Jupiter, Wellington and Palm Beach Gardens";

export const STEPS: { n: string; icon: IconName; title: string; text: string }[] = [
  { n: "01", icon: "house", title: "Free In-Home Consultation", text: "We visit your home, listen to your goals and bring samples to see in your own light." },
  { n: "02", icon: "ruler", title: "Custom Design & Measurement", text: "We help you choose styles and fabrics, then measure every window precisely." },
  { n: "03", icon: "drill", title: "Expert Installation", text: "Our team installs everything cleanly and makes sure each piece works perfectly." },
  { n: "04", icon: "sun", title: "Enjoy", text: "Relax in a home with better light, comfort and privacy, every day." },
];

type FamilyProject = { city: string; room: string; caption?: string };
type Family = {
  slug: string;
  lower: string;
  intro: string;
  answer: string[];
  benHeading: string;
  benefits: { icon: IconName; title: string; text: string }[];
  projects: FamilyProject[];
  bestFor: string;
  how: string;
  motorized: string;
  related: ProductName[];
};

export const FAMILY_ORDER = [
  "Zebra Shades",
  "Cellular Shades",
  "Roman Shades",
] as const;
export type FamilyName = (typeof FAMILY_ORDER)[number];

/** Copy from Product Family.dc.html. Items marked as unconfirmed are tagged until Miami Blinds approves them. */
export const FAMILY: Record<FamilyName, Family> = {
  "Zebra Shades": {
    slug: "zebra-shades", lower: "zebra shades",
    intro: "Alternating sheer and solid bands give you view-through, light control and privacy in one shade.",
    answer: ["Zebra shades use alternating sheer and solid fabric bands that let the shade go from open to closed, giving view-through, light control and privacy.", "You line the bands up to see out, or offset them when you want more privacy.", "Each shade is made to the exact size of your window and installed by our own team."],
    benHeading: "See out. Stay in control.",
    benefits: [
      { icon: "sun", title: "Light control", text: "Move the bands to let in more light or less." },
      { icon: "eye", title: "View-through", text: "Sheer bands let you see out while the shade is down." },
      { icon: "eye-off", title: "Privacy", text: "Offset the bands when you want a more private room." },
      { icon: "gem", title: "A clean look", text: "Simple horizontal bands suit modern rooms." },
    ],
    projects: [{ city: "Miami", room: "Living Rooms", caption: "Alternating bands set the light just right in a city living room." }, { city: "Weston", room: "Kitchens", caption: "Zebra shades balance light and privacy in an open kitchen." }, { city: "Aventura", room: "Bedrooms" }],
    bestFor: "Zebra shades are ideal for homeowners looking for a contemporary, sophisticated window treatment that combines privacy, natural light control, and modern design. They are particularly popular in living rooms, dining rooms, bedrooms, and home offices.",
    how: "Alternating sheer and solid fabric bands let the shade go from open to closed. You line the bands up to see through, or offset them for more privacy.",
    motorized: "Yes! Motorized zebra shades allow you to conveniently adjust your privacy and lighting using a remote control, smartphone, or compatible smart home system.",
    related: ["Roller Shades", "Cellular Shades", "Roman Shades"],
  },
  "Cellular Shades": {
    slug: "cellular-shades", lower: "cellular shades",
    intro: "Honeycomb-shaped fabric cells give your windows a clean, soft look.",
    answer: ["Cellular shades, also known as honeycomb shades, are window treatments designed with unique air-trapping pockets that help insulate your windows, improve energy efficiency, and provide a clean, elegant appearance.", "Their honeycomb-shaped cells trap air, creating an insulating barrier between the window and your living space.", "Each shade is made to the exact size of your window and installed by our own team."],
    benHeading: "A clean, soft look.",
    benefits: [
      { icon: "gem", title: "A clean, soft look", text: "Honeycomb cells give windows a simple, tailored finish." },
      { icon: "thermometer", title: "An extra layer", text: "The cells add a layer between the window and the room." },
      { icon: "sun", title: "Light control", text: "Choose a fabric to set how much light comes in." },
      { icon: "eye-off", title: "Privacy", text: "A lowered shade keeps the room private." },
    ],
    projects: [{ city: "Homestead", room: "Bedrooms", caption: "A quiet, clean look for a guest room." }, { city: "Fort Lauderdale", room: "Bedrooms" }, { city: "Jupiter", room: "Living Rooms" }],
    bestFor: "They are ideal for homeowners looking to improve indoor comfort, reduce heat gain, increase privacy, and improve energy efficiency. They are especially beneficial in South Florida's warm climate.",
    how: "Their honeycomb-shaped cells trap air, creating an insulating barrier between the window and your living space. They are available in light-filtering, blackout, and top-down/bottom-up configurations.",
    motorized: "Yes! Compatible cellular shades can be motorized for effortless operation and added convenience.",
    related: ["Roller Shades", "Zebra Shades", "Roman Shades"],
  },
  "Roman Shades": {
    slug: "roman-shades", lower: "Roman shades",
    intro: "Soft fabric folds into neat pleats as it rises, for a soft, tailored look.",
    answer: ["Roman shades are elegant fabric window treatments that create decorative horizontal folds when raised.", "They combine the softness of traditional drapery with the functionality of window shades.", "Each shade is made to the exact size of your window and installed by our own team."],
    benHeading: "Soft fabric, neat pleats.",
    benefits: [
      { icon: "gem", title: "A soft, tailored look", text: "Fabric folds into neat pleats as the shade rises." },
      { icon: "pencil-ruler", title: "Fabric choice", text: "Choose a fabric and style that suit your room." },
      { icon: "eye-off", title: "Privacy", text: "Lower the shade for a more private room." },
      { icon: "ruler", title: "Made to measure", text: "Made to the exact size of your window." },
    ],
    projects: [{ city: "Plantation", room: "Dining Rooms", caption: "Soft pleats add warmth to a formal dining room." }, { city: "Coral Gables", room: "Bedrooms", caption: "Roman shades add a soft finish to a bedroom." }, { city: "Delray Beach", room: "Living Rooms" }],
    bestFor: "Roman shades are perfect for homeowners seeking a warm, sophisticated, and luxurious interior. They complement contemporary, coastal, transitional, and traditional home designs.",
    how: "The fabric folds neatly as the shade is raised and extends when lowered. Depending on the fabric and lining selected, Roman shades can provide varying levels of light control and privacy.",
    motorized: "Yes! Compatible Roman shades can be motorized, providing convenient operation while maintaining their elegant appearance.",
    related: ["Plantation Shutters", "Cellular Shades", "Wood and Faux-Wood Blinds"],
  },
};

/** Real hero photos for the product family pages that have one. The rest still show the placeholder. */
export const FAMILY_HERO: Partial<Record<FamilyName, { src: string; alt: string }>> = {
  "Zebra Shades": { src: "/images/products/zebra-shades-living-room.jpg", alt: "Gray zebra shades with alternating sheer and solid bands in a living room" },
  "Cellular Shades": { src: "/images/products/cellular-shades-window-seat.jpg", alt: "White cellular shades on corner windows next to a window seat with striped pillows" },
  "Roman Shades": { src: "/images/products/woven-roman-shades-dining-nook.jpg", alt: "Woven natural Roman shades over corner windows in a dining nook with a pool view" },
};
