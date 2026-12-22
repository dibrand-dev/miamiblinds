import type { IconName } from "@/components/icon-paths";

/** Names, URLs and one-line descriptions of the 10 product pages (same as Products.dc.html). */
export const CATALOG = {
  "Plantation Shutters": { href: "/plantation-shutters/", text: "Timeless architecture for every window, with precise light control.", img: "/images/products/plantation-shutters-arched-window.jpg" as string | null, alt: "White plantation shutters fitted to an arched window and side panels in a living room" },
  "Roller Shades": { href: "/roller-shades/", text: "Clean lines that cut glare and heat while keeping your view.", img: "/images/products/roller-shades-bathroom-windows.jpg" as string | null, alt: "Light-filtering roller shades on two bathroom windows beside a freestanding tub" },
  "Motorized Shades": { href: "/motorized-shades/", text: "Light and privacy at the touch of a button, a phone or your voice.", img: "motorized", alt: "Motorized shades over sliding doors in a living room" },
  "Zebra Shades": { href: "/zebra-shades/", text: "Alternating sheer and solid bands that you line up for the light and privacy you want.", img: "/images/products/zebra-shades-living-room.jpg" as string | null, alt: "Gray zebra shades with alternating sheer and solid bands in a living room" },
  Silhouettes: { href: "/silhouettes/", text: "Soft fabric vanes between sheer layers that tilt to filter the light.", img: null, alt: "" },
  "Cellular Shades": { href: "/cellular-shades/", text: "Honeycomb-shaped fabric cells in a clean, soft look.", img: null, alt: "" },
  "Roman Shades": { href: "/roman-shades/", text: "Soft fabric that folds into neat pleats as it rises.", img: "/images/products/woven-roman-shades-dining-nook.jpg" as string | null, alt: "Woven natural Roman shades over corner windows in a dining nook with a pool view" },
  "Sliding Fabric Panels": { href: "/sliding-fabric-panels/", text: "Fabric panels that glide on a track across wide doors and windows.", img: null, alt: "" },
  "Vertical Blinds": { href: "/vertical-blinds/", text: "Vertical slats that tilt and slide across large openings.", img: null, alt: "" },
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
  /** Which answer sentences still need Miami Blinds to confirm. */
  flagNote: string;
  benHeading: string;
  benefits: { icon: IconName; title: string; text: string }[];
  projects: FamilyProject[];
  who: string;
  how: string;
  /** Unconfirmed "how it works" copy. */
  howPlaceholder?: boolean;
  /** Sentence 1 of the answer needs confirming, so the first FAQ answer is a placeholder. */
  faq1Placeholder: boolean;
  related: ProductName[];
};

export const FAMILY_ORDER = [
  "Zebra Shades",
  "Silhouettes",
  "Cellular Shades",
  "Roman Shades",
  "Sliding Fabric Panels",
  "Vertical Blinds",
] as const;
export type FamilyName = (typeof FAMILY_ORDER)[number];

/** Copy from Product Family.dc.html. Items marked as unconfirmed are tagged until Miami Blinds approves them. */
export const FAMILY: Record<FamilyName, Family> = {
  "Zebra Shades": {
    slug: "zebra-shades", lower: "zebra shades",
    intro: "Alternating sheer and solid bands give you view-through, light control and privacy in one shade.",
    answer: ["Zebra shades use alternating sheer and solid fabric bands that let the shade go from open to closed, giving view-through, light control and privacy.", "You line the bands up to see out, or offset them when you want more privacy.", "Each shade is made to the exact size of your window and installed by our own team."],
    flagNote: "Sentence 2: to be validated by Miami Blinds",
    benHeading: "See out. Stay in control.",
    benefits: [
      { icon: "sun", title: "Light control", text: "Move the bands to let in more light or less." },
      { icon: "eye", title: "View-through", text: "Sheer bands let you see out while the shade is down." },
      { icon: "eye-off", title: "Privacy", text: "Offset the bands when you want a more private room." },
      { icon: "gem", title: "A clean look", text: "Simple horizontal bands suit modern rooms." },
    ],
    projects: [{ city: "Miami", room: "Living Rooms", caption: "Alternating bands set the light just right in a city living room." }, { city: "Weston", room: "Kitchens", caption: "Zebra shades balance light and privacy in an open kitchen." }, { city: "Aventura", room: "Bedrooms" }],
    who: "Homeowners who want to see out and still control light and privacy with a single shade.",
    how: "Alternating sheer and solid fabric bands let the shade go from open to closed. You line the bands up to see through, or offset them for more privacy.",
    faq1Placeholder: false,
    related: ["Roller Shades", "Silhouettes", "Cellular Shades"],
  },
  Silhouettes: {
    slug: "silhouettes", lower: "Silhouettes",
    intro: "Soft fabric vanes between sheer layers tilt to filter the light that comes into your home.",
    answer: ["Silhouettes are shades with soft fabric vanes held between two sheer layers.", "The vanes tilt to filter the light and close for more privacy.", "Each shade is made to the exact size of your window and installed by our own team."],
    flagNote: "Sentences 1 and 2: to be validated by Miami Blinds",
    benHeading: "Soft, filtered light.",
    benefits: [
      { icon: "sun", title: "Filtered light", text: "Tilt the vanes to soften the light in the room." },
      { icon: "eye", title: "A view that stays", text: "Sheer layers keep the view while softening the glare." },
      { icon: "eye-off", title: "Privacy", text: "Close the vanes when you want a more private room." },
      { icon: "gem", title: "A soft, refined look", text: "Fabric vanes give windows a soft finish." },
    ],
    projects: [{ city: "Kendall", room: "Bedrooms", caption: "Soft vanes filter the morning light in a family bedroom." }, { city: "Miami Beach", room: "Bathrooms", caption: "Silhouettes keep a bathroom bright and private." }, { city: "Boca Raton", room: "Living Rooms" }],
    who: "Homeowners who want soft, filtered light without giving up the view.",
    how: "Soft fabric vanes sit between two sheer layers. Tilting the vanes filters the light or closes the view.",
    howPlaceholder: true,
    faq1Placeholder: true,
    related: ["Zebra Shades", "Roller Shades", "Roman Shades"],
  },
  "Cellular Shades": {
    slug: "cellular-shades", lower: "cellular shades",
    intro: "Honeycomb-shaped fabric cells give your windows a clean, soft look.",
    answer: ["Cellular shades are shades made of fabric folded into honeycomb-shaped cells.", "The cells give the shade a clean, soft look when it is lowered.", "Each shade is made to the exact size of your window and installed by our own team."],
    flagNote: "Sentences 1 and 2: to be validated by Miami Blinds",
    benHeading: "A clean, soft look.",
    benefits: [
      { icon: "gem", title: "A clean, soft look", text: "Honeycomb cells give windows a simple, tailored finish." },
      { icon: "thermometer", title: "An extra layer", text: "The cells add a layer between the window and the room." },
      { icon: "sun", title: "Light control", text: "Choose a fabric to set how much light comes in." },
      { icon: "eye-off", title: "Privacy", text: "A lowered shade keeps the room private." },
    ],
    projects: [{ city: "Homestead", room: "Bedrooms", caption: "A quiet, clean look for a guest room." }, { city: "Fort Lauderdale", room: "Bedrooms" }, { city: "Jupiter", room: "Living Rooms" }],
    who: "Homeowners who want a simple, soft look at the window.",
    how: "The fabric is folded into honeycomb-shaped cells, and the shade raises and lowers over the window.",
    howPlaceholder: true,
    faq1Placeholder: true,
    related: ["Roller Shades", "Roman Shades", "Silhouettes"],
  },
  "Roman Shades": {
    slug: "roman-shades", lower: "Roman shades",
    intro: "Soft fabric folds into neat pleats as it rises, for a soft, tailored look.",
    answer: ["Roman shades are fabric shades that fold into neat pleats as they rise.", "When lowered, the fabric hangs as a soft, flat panel over the window.", "Each shade is made to the exact size of your window and installed by our own team."],
    flagNote: "Sentences 1 and 2: to be validated by Miami Blinds",
    benHeading: "Soft fabric, neat pleats.",
    benefits: [
      { icon: "gem", title: "A soft, tailored look", text: "Fabric folds into neat pleats as the shade rises." },
      { icon: "pencil-ruler", title: "Fabric choice", text: "Choose a fabric and style that suit your room." },
      { icon: "eye-off", title: "Privacy", text: "Lower the shade for a more private room." },
      { icon: "ruler", title: "Made to measure", text: "Made to the exact size of your window." },
    ],
    projects: [{ city: "Plantation", room: "Dining Rooms", caption: "Soft pleats add warmth to a formal dining room." }, { city: "Coral Gables", room: "Bedrooms", caption: "Roman shades add a soft finish to a bedroom." }, { city: "Delray Beach", room: "Living Rooms" }],
    who: "Homeowners who want fabric and a soft, tailored look at the window.",
    how: "The fabric folds into neat pleats as the shade rises and hangs as a flat panel when it is lowered.",
    howPlaceholder: true,
    faq1Placeholder: true,
    related: ["Plantation Shutters", "Cellular Shades", "Silhouettes"],
  },
  "Sliding Fabric Panels": {
    slug: "sliding-fabric-panels", lower: "sliding fabric panels",
    intro: "Fabric panels glide on a track across wide doors and windows.",
    answer: ["Sliding fabric panels are panels of fabric that glide on a track across wide doors and windows.", "You slide them open or closed to control the light and privacy of a large opening.", "Each set is made to the exact size of your opening and installed by our own team."],
    flagNote: "Sentences 1 and 2: to be validated by Miami Blinds",
    benHeading: "Fabric for wide openings.",
    benefits: [
      { icon: "ruler", title: "Made for wide openings", text: "Panels glide across wide doors and windows." },
      { icon: "sun", title: "Light control", text: "Slide the panels to let light in or filter it." },
      { icon: "eye-off", title: "Privacy", text: "Close the panels across the opening for more privacy." },
      { icon: "gem", title: "A soft, simple look", text: "Fabric panels give large glass areas a clean finish." },
    ],
    projects: [{ city: "Pompano Beach", room: "Living Rooms", caption: "Panels glide across a wide patio door." }, { city: "Doral", room: "Dining Rooms" }, { city: "Wellington", room: "Living Rooms" }],
    who: "Homeowners with wide doors or large windows who want fabric across the opening.",
    how: "Fabric panels glide on a track across the opening, and you slide them open or closed.",
    howPlaceholder: true,
    faq1Placeholder: true,
    related: ["Roller Shades", "Vertical Blinds", "Motorized Shades"],
  },
  "Vertical Blinds": {
    slug: "vertical-blinds", lower: "vertical blinds",
    intro: "Vertical slats tilt and slide across large openings to control light and privacy.",
    answer: ["Vertical blinds are PVC or fabric slats that hang vertically from a sliding track and tilt and slide across large openings, operated by a chain or wand.", "They suit wide sliding doors and large windows.", "Each set is made to the exact size of your opening and installed by our own team."],
    flagNote: "Sentence 2: to be validated by Miami Blinds",
    benHeading: "Built for large openings.",
    benefits: [
      { icon: "ruler", title: "Made for large openings", text: "Slats tilt and slide across wide doors and windows." },
      { icon: "sun", title: "Light control", text: "Tilt the slats to let light in or cut the glare." },
      { icon: "eye-off", title: "Privacy", text: "Close the slats when you want a more private room." },
      { icon: "check", title: "Simple to operate", text: "Operated by a chain or wand." },
    ],
    projects: [{ city: "West Palm Beach", room: "Dining Rooms", caption: "Vertical blinds for a wide sliding door off the dining area." }, { city: "Hollywood", room: "Living Rooms" }, { city: "Boynton Beach", room: "Bedrooms" }],
    who: "Homeowners with wide sliding doors or large windows who want simple control over light and privacy.",
    how: "Slats hang vertically from a sliding track and tilt and slide across the opening. They are operated by a chain or wand.",
    faq1Placeholder: false,
    related: ["Sliding Fabric Panels", "Roller Shades", "Wood and Faux-Wood Blinds"],
  },
};

/** Real hero photos for the product family pages that have one. The rest still show the placeholder. */
export const FAMILY_HERO: Partial<Record<FamilyName, { src: string; alt: string }>> = {
  "Zebra Shades": { src: "/images/products/zebra-shades-living-room.jpg", alt: "Gray zebra shades with alternating sheer and solid bands in a living room" },
  "Roman Shades": { src: "/images/products/woven-roman-shades-dining-nook.jpg", alt: "Woven natural Roman shades over corner windows in a dining nook with a pool view" },
};
