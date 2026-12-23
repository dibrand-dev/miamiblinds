/**
 * SAMPLE CONTENT from the Claude Design prototype (generated images, invented cities and captions).
 * It exists only so the pages can be reviewed. Replace with real projects/reviews from the admin panel
 * before the cutover. Nothing here is a real client project.
 */

export const ROOMS = ["All Rooms", "Living Rooms", "Bedrooms", "Dining Rooms", "Kitchens", "Bathrooms", "Laundry Rooms", "Garages", "Home Offices", "Kids Rooms"] as const;
export const PRODUCT_FILTERS = ["All Products", "Roller Shades", "Motorized Shades", "Plantation Shutters", "Blinds"] as const;

export type SampleProject = {
  img: string | null;
  room: (typeof ROOMS)[number];
  product: (typeof PRODUCT_FILTERS)[number];
  city: string;
  ratio: string;
  caption: string;
};

export const PROJECTS: SampleProject[] = [
  { img: "living-b", room: "Living Rooms", product: "Motorized Shades", city: "Fort Lauderdale", ratio: "4 / 5", caption: "Floor-to-ceiling sun screens frame the water without the glare." },
  { img: "bed-b", room: "Bedrooms", product: "Roller Shades", city: "Coral Gables", ratio: "4 / 3", caption: "Soft morning light in a calm primary suite." },
  { img: null, room: "Living Rooms", product: "Plantation Shutters", city: "Coral Springs", ratio: "1 / 1", caption: "Classic white shutters for a sunny family room." },
  { img: "kitchen-b", room: "Dining Rooms", product: "Roller Shades", city: "Weston", ratio: "4 / 3", caption: "A bright dining room, cooler through the afternoon." },
  { img: "bath-b", room: "Bathrooms", product: "Motorized Shades", city: "Boca Raton", ratio: "4 / 5", caption: "Privacy on demand for a spa-like bath." },
  { img: "living-a", room: "Living Rooms", product: "Roller Shades", city: "Aventura", ratio: "4 / 3", caption: "Light-filtering shades soften a lakeside living room." },
  { img: "r-kitchen", room: "Kitchens", product: "Roller Shades", city: "Pembroke Pines", ratio: "16 / 10", caption: "Glare-free counters, view intact." },
  { img: "bed-a", room: "Bedrooms", product: "Motorized Shades", city: "Miami Beach", ratio: "1 / 1", caption: "One touch from bright to private." },
  { img: null, room: "Kitchens", product: "Blinds", city: "Palm Beach Gardens", ratio: "4 / 3", caption: "Faux-wood blinds for a busy kitchen." },
  { img: "kitchen-a", room: "Dining Rooms", product: "Motorized Shades", city: "Doral", ratio: "4 / 5", caption: "Shades that rise with the evening light." },
  { img: "r-media", room: "Bedrooms", product: "Roller Shades", city: "Delray Beach", ratio: "16 / 10", caption: "Blackout fabric for deep, uninterrupted sleep." },
  { img: "bath-a", room: "Bathrooms", product: "Roller Shades", city: "Hollywood", ratio: "4 / 3", caption: "A clean, airy finish for a garden tub." },
];

export const FABRICS = [
  { kicker: "Sun Screen", name: "1%", full: "Sun Screen 1%", headline: "Least see-through · Most privacy", img: "f1", room: "r-living", ideal: "Sunny, west-facing rooms", p: 5, v: 2, l: 2,
    desc: "The tightest weave in our sun screen range. Maximum privacy with natural light still coming through.",
    points: ["Most privacy among sun screen fabrics", "Helps block harmful UV rays", "Reduces heat and glare", "Keeps a clean view out"] },
  { kicker: "Sun Screen", name: "3%", full: "Sun Screen 3%", headline: "High privacy · Clear outdoor view", img: "f3", room: "r-living", ideal: "Living rooms, dining rooms, offices", p: 4, v: 3, l: 3,
    desc: "A great balance of privacy and view, with minimal see-through during the day.",
    points: ["High privacy during the day", "Helps block harmful UV rays", "Reduces heat and glare", "Clear view with minimal see-through"] },
  { kicker: "Sun Screen", name: "5%", full: "Sun Screen 5%", headline: "Balanced privacy · Bright natural light", img: "f5", room: "r-dining", ideal: "Common areas and kitchens", p: 3, v: 4, l: 4,
    desc: "Comfort and view in equal measure. Our most versatile choice for open living spaces.",
    points: ["Good privacy with a bright view", "Helps block harmful UV rays", "Reduces heat and glare", "A bit more see-through than 3%"] },
  { kicker: "Sun Screen", name: "10%", full: "Sun Screen 10%", headline: "Most see-through · Most open view", img: "f10", room: "r-kitchen", ideal: "Rooms where the view comes first", p: 2, v: 5, l: 5,
    desc: "The most open weave, for maximum natural light and the brightest view.",
    points: ["Most open view and brightest light", "Helps block harmful UV rays", "Reduces heat and glare", "Ideal where you want the view"] },
  { kicker: "Privacy", name: "Light Filtering", full: "Light Filtering", headline: "Not see-through · Filters light", img: "flt", room: "r-dining", ideal: "Living rooms, dining rooms, common areas", p: 5, v: 0, l: 3,
    desc: "Beautifully bright spaces with full privacy. The fabric lets in soft, diffused light.",
    points: ["Cannot see through the fabric", "Soft, diffused natural light", "Reduces glare", "A warm, elegant look"] },
  { kicker: "Darkening", name: "Blackout", full: "Blackout Shades", headline: "Complete darkness · Ideal for bedrooms", img: "bo", room: "r-media", ideal: "Bedrooms, nurseries, media rooms", p: 5, v: 0, l: 0,
    desc: "Maximum privacy and total light control, day and night.",
    points: ["Blocks 100% of outside light", "Complete privacy day and night", "Excellent energy efficiency", "Helps reduce outside noise"] },
] as const;

/**
 * Real Google reviews, word for word (names are the public Google names). They have no star rating
 * yet, so none is shown. No profile photos until Miami Blinds consents and the admin panel stores a copy
 * (never hotlink Google): the card shows initials.
 */
export const TESTIMONIALS = [
  { name: "Claudia Gil", quote: "I have worked with Miami Blinds on various projects & I can truly say they are the best! Always on time, professional & install quality products. I highly recommend them!" },
  { name: "Rich P.", quote: "Sergio and his team did a great job with our new blinds. We got a combination of plantation shutters and roller blades to match the existing look in our home. We couldn’t be happier, thank you." },
  { name: "Jeanette Reyes", quote: "My window treatments look amazing. I met with Sergio and he had a binder with different sample colors for the zebra blinds I wanted. He listened and advised me on the best colors to choose and kept the price within my budget. The work was done to perfection!" },
  { name: "Mark Degance", quote: "We had a great experience working with Sergio at Miami blinds. He was extremely professional, well-versed, and executed the job with precision. We would highly recommend them to anybody looking at getting blinds." },
  { name: "Alex Torres", quote: "I don’t call these guys workers, I called them artists. They totally transformed my house, and we’re very reasonably priced as well. So happy!" },
  { name: "Alain Adler", quote: "Stop scrolling and just call Sergio at Miami Blinds, he will fix it!" },
] as const;
