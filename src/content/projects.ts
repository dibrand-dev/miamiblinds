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
};

export const PER_PAGE = 12;

export const ROOM_FILTERS = [
  { label: "All Rooms", slug: "all" },
  { label: "Living Rooms", slug: "living-rooms" },
  { label: "Bedrooms", slug: "bedrooms" },
  { label: "Dining Rooms", slug: "dining-rooms" },
  { label: "Kitchens", slug: "kitchens" },
  { label: "Bathrooms", slug: "bathrooms" },
];

export const PRODUCT_FILTERS = [
  { label: "All Products", slug: "all" },
  { label: "Plantation Shutters", slug: "plantation-shutters" },
  { label: "Roller Shades", slug: "roller-shades" },
  { label: "Motorized Shades", slug: "motorized-shades" },
  { label: "Zebra Shades", slug: "zebra-shades" },
  { label: "Silhouettes", slug: "silhouettes" },
  { label: "Cellular Shades", slug: "cellular-shades" },
  { label: "Roman Shades", slug: "roman-shades" },
  { label: "Sliding Fabric Panels", slug: "sliding-fabric-panels" },
  { label: "Vertical Blinds", slug: "vertical-blinds" },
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
  { img: null, room: "Bedrooms", product: "Silhouettes", city: "Kendall", ratio: "4 / 3", caption: "Soft vanes filter the morning light in a family bedroom." },
  { img: null, room: "Bedrooms", product: "Cellular Shades", city: "Homestead", ratio: "1 / 1", caption: "A quiet, clean look for a guest room." },
  { img: null, room: "Dining Rooms", product: "Roman Shades", city: "Plantation", ratio: "4 / 3", caption: "Soft pleats add warmth to a formal dining room." },
  { img: null, room: "Living Rooms", product: "Sliding Fabric Panels", city: "Pompano Beach", ratio: "16 / 10", caption: "Panels glide across a wide patio door." },
  { img: null, room: "Dining Rooms", product: "Vertical Blinds", city: "West Palm Beach", ratio: "4 / 5", caption: "Vertical blinds for a wide sliding door off the dining area." },
  { img: null, room: "Kitchens", product: "Wood and Faux-Wood Blinds", city: "Boynton Beach", ratio: "4 / 3", caption: "Faux-wood blinds that keep the sink window bright." },
  { img: null, room: "Bedrooms", product: "Plantation Shutters", city: "Jupiter", ratio: "1 / 1", caption: "Shutters give a primary bedroom full light control." },
  { img: null, room: "Living Rooms", product: "Plantation Shutters", city: "Wellington", ratio: "4 / 5", caption: "White shutters for a bright living room." },
  { img: null, room: "Bedrooms", product: "Roman Shades", city: "Coral Gables", ratio: "16 / 10", caption: "Roman shades add a soft finish to a bedroom." },
  { img: null, room: "Kitchens", product: "Zebra Shades", city: "Weston", ratio: "4 / 3", caption: "Zebra shades balance light and privacy in an open kitchen." },
  { img: null, room: "Bathrooms", product: "Silhouettes", city: "Miami Beach", ratio: "4 / 3", caption: "Silhouettes keep a bathroom bright and private." },
];

export const PAIRS = [
  { title: "Waterfront living room", city: "Fort Lauderdale", text: "Sheer sun screen shades soften the glare while keeping the water view.", room: "living room" },
  { title: "Primary bedroom", city: "Coral Gables", text: "Soft morning light in a calm primary suite.", room: "bedroom" },
  { title: "Sunny family room", city: "Coral Springs", text: "Classic white shutters for a sunny family room.", room: "family room" },
];

export const slugHref = (s: string) => (s === "all" ? "/projects/" : `/projects/${s}/`);

export function filterProjects(filter: string, all: readonly Project[] = PROJECTS) {
  const room = ROOM_FILTERS.find((r) => r.slug === filter && filter !== "all");
  const prod = PRODUCT_FILTERS.find((r) => r.slug === filter && filter !== "all");
  const active = room ?? prod;
  const list = all.filter((p) => (!room || p.room === room.label) && (!prod || p.product === prod.label));
  return { room, prod, active, list, pages: Math.max(1, Math.ceil(list.length / PER_PAGE)) };
}
