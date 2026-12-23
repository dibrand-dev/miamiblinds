/** Sample projects from Projects.dc.html. The first 12 are the homepage samples, the rest have placeholder photos. Replace with the database. */
export type Project = {
  img: string | null;
  imgUrl?: string | null;
  alt?: string;
  room: string;
  product: string;
  city: string;
  ratio: string;
  caption: string;
  /** Title and short description from the admin (absent on built-in sample projects). */
  short?: string;
  text?: string;
};

export const PER_PAGE = 12;

export const ROOM_FILTERS = [
  { label: "All Rooms", slug: "all" },
  { label: "Living Rooms", slug: "living-rooms" },
  { label: "Bedrooms", slug: "bedrooms" },
  { label: "Dining Rooms", slug: "dining-rooms" },
  { label: "Kitchens", slug: "kitchens" },
  { label: "Bathrooms", slug: "bathrooms" },
  { label: "Laundry Rooms", slug: "laundry-rooms" },
  { label: "Garages", slug: "garages" },
  { label: "Home Offices", slug: "home-offices" },
  { label: "Kids Rooms", slug: "kids-rooms" },
];

export const PRODUCT_FILTERS = [
  { label: "All Products", slug: "all" },
  { label: "Plantation Shutters", slug: "plantation-shutters" },
  { label: "Roller Shades", slug: "roller-shades" },
  { label: "Motorized Shades", slug: "motorized-shades" },
  { label: "Zebra Shades", slug: "zebra-shades" },
  { label: "Cellular Shades", slug: "cellular-shades" },
  { label: "Roman Shades", slug: "roman-shades" },
  { label: "Wood and Faux-Wood Blinds", slug: "wood-faux-wood-blinds" },
];

export const PROJECTS: Project[] = [
  { img: "living-b", room: "Living Rooms", product: "Motorized Shades", city: "Fort Lauderdale", ratio: "4 / 5", caption: "Floor-to-ceiling sun screens frame the water without the glare." },
  { img: "bed-b", room: "Bedrooms", product: "Roller Shades", city: "Coral Gables", ratio: "4 / 3", caption: "Soft morning light in a calm primary suite." },
  { img: null, room: "Living Rooms", product: "Plantation Shutters", city: "Coral Springs", ratio: "1 / 1", caption: "Classic white shutters for a sunny family room." },
  { img: "kitchen-b", room: "Dining Rooms", product: "Roller Shades", city: "Weston", ratio: "4 / 3", caption: "A bright dining room, cooler through the afternoon." },
  { img: "bath-b", room: "Bathrooms", product: "Motorized Shades", city: "Boca Raton", ratio: "4 / 5", caption: "Privacy on demand for a spa-like bath." },
  { img: "living-a", room: "Living Rooms", product: "Roller Shades", city: "Aventura", ratio: "4 / 3", caption: "Light-filtering shades soften a lakeside living room." },
  { img: "r-kitchen", room: "Kitchens", product: "Roller Shades", city: "Pembroke Pines", ratio: "16 / 10", caption: "Glare-free counters, view intact." },
  { img: "bed-a", room: "Bedrooms", product: "Motorized Shades", city: "Miami Beach", ratio: "1 / 1", caption: "One touch from bright to private." },
  { img: null, room: "Kitchens", product: "Wood and Faux-Wood Blinds", city: "Palm Beach Gardens", ratio: "4 / 3", caption: "Faux-wood blinds for a busy kitchen." },
  { img: "kitchen-a", room: "Dining Rooms", product: "Motorized Shades", city: "Doral", ratio: "4 / 5", caption: "Shades that rise with the evening light." },
  { img: "r-media", room: "Bedrooms", product: "Roller Shades", city: "Delray Beach", ratio: "16 / 10", caption: "Blackout fabric for deep, uninterrupted sleep." },
  { img: "bath-a", room: "Bathrooms", product: "Roller Shades", city: "Hollywood", ratio: "4 / 3", caption: "A clean, airy finish for a garden tub." },
  { img: null, room: "Living Rooms", product: "Zebra Shades", city: "Miami", ratio: "4 / 5", caption: "Alternating bands set the light just right in a city living room." },
  { img: null, room: "Bedrooms", product: "Cellular Shades", city: "Homestead", ratio: "1 / 1", caption: "A quiet, clean look for a guest room." },
  { img: null, room: "Dining Rooms", product: "Roman Shades", city: "Plantation", ratio: "4 / 3", caption: "Soft pleats add warmth to a formal dining room." },
  { img: null, room: "Kitchens", product: "Wood and Faux-Wood Blinds", city: "Boynton Beach", ratio: "4 / 3", caption: "Faux-wood blinds that keep the sink window bright." },
  { img: null, room: "Bedrooms", product: "Plantation Shutters", city: "Jupiter", ratio: "1 / 1", caption: "Shutters give a primary bedroom full light control." },
  { img: null, room: "Living Rooms", product: "Plantation Shutters", city: "Wellington", ratio: "4 / 5", caption: "White shutters for a bright living room." },
  { img: null, room: "Bedrooms", product: "Roman Shades", city: "Coral Gables", ratio: "16 / 10", caption: "Roman shades add a soft finish to a bedroom." },
  { img: null, room: "Kitchens", product: "Zebra Shades", city: "Weston", ratio: "4 / 3", caption: "Zebra shades balance light and privacy in an open kitchen." },
];

export const PAIRS = [
  {
    title: "Arched French doors", city: "Palm Beach Gardens", room: "family room",
    text: "Stained shutters built to the arch and to each door panel, so the whole opening works as one piece.",
    before: { src: "/images/before-after/arched-french-doors-before.jpg", alt: "Before: bare arched French doors and side window in an empty room" },
    after: { src: "/images/before-after/arched-french-doors-after.jpg", alt: "After: dark stained plantation shutters on the arched French doors and the side window" },
  },
  {
    title: "Arched window with bench", city: "Boca Raton", room: "living room",
    text: "Shutters made to the curve of the arch, with a tilt rod on the lower panels, cut the afternoon glare and keep the garden view.",
    before: { src: "/images/before-after/arched-window-bench-before.jpg", alt: "Before: arched window with a black frame above a built-in bench" },
    after: { src: "/images/before-after/arched-window-bench-after.jpg", alt: "After: white plantation shutters shaped to the arched window above the bench" },
  },
  {
    title: "Primary suite doors", city: "Wellington", room: "bedroom",
    text: "White shutters on the French doors and side lights replace the old vertical blinds and swing with the doors.",
    before: { src: "/images/before-after/primary-suite-doors-before.jpg", alt: "Before: vertical blinds over the glass doors of a primary bedroom" },
    after: { src: "/images/before-after/primary-suite-doors-after.jpg", alt: "After: white plantation shutters on the French doors and side lights of the primary bedroom" },
  },
  {
    title: "Bedroom window", city: "Coral Springs", room: "bedroom",
    text: "A clean white shutter inside the casing gives this bedroom privacy and light control you can adjust with one hand.",
    before: { src: "/images/before-after/bedroom-window-before.jpg", alt: "Before: bedroom window with a black frame and no window treatment" },
    after: { src: "/images/before-after/bedroom-window-after.jpg", alt: "After: the same bedroom window with a white plantation shutter" },
  },
  {
    title: "Dining room windows", city: "Plantation", room: "dining room",
    text: "Shutters sized to each opening, from the small square windows to the large corner window, keep the dining room private and bright.",
    before: { src: "/images/before-after/dining-windows-before.jpg", alt: "Before: dining room windows with no window treatment" },
    after: { src: "/images/before-after/dining-windows-after.jpg", alt: "After: the same dining room with white plantation shutters on the windows" },
  },
  { title: "Waterfront living room", city: "Fort Lauderdale", text: "Sheer sun screen shades soften the glare while keeping the water view.", room: "living room", photo: { src: "/images/waterfront-living-room-fort-lauderdale.jpg", alt: "Waterfront living room in Fort Lauderdale with sheer sun screen roller shades over sliding glass doors" } },
];

export const slugHref = (s: string) => (s === "all" ? "/projects/" : `/projects/${s}/`);

export function filterProjects(filter: string, all: readonly Project[] = PROJECTS) {
  const room = ROOM_FILTERS.find((r) => r.slug === filter && filter !== "all");
  const prod = PRODUCT_FILTERS.find((r) => r.slug === filter && filter !== "all");
  const active = room ?? prod;
  const list = all.filter((p) => (!room || p.room === room.label) && (!prod || p.product === prod.label));
  return { room, prod, active, list, pages: Math.max(1, Math.ceil(list.length / PER_PAGE)) };
}
