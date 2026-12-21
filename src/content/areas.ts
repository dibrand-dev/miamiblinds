export const AREAS = [
  { slug: "miami-dade", short: "Miami-Dade", full: "Miami-Dade County", cities: ["Miami", "Miami Beach", "Coral Gables", "Aventura", "Doral", "Kendall", "Homestead"], projectCities: ["Coral Gables", "Aventura", "Miami Beach", "Doral"] },
  { slug: "broward", short: "Broward", full: "Broward County", cities: ["Fort Lauderdale", "Hollywood", "Weston", "Pembroke Pines", "Coral Springs", "Plantation", "Pompano Beach"], projectCities: ["Fort Lauderdale", "Weston", "Pembroke Pines", "Coral Springs", "Hollywood"] },
  { slug: "palm-beach", short: "Palm Beach", full: "Palm Beach County", cities: ["West Palm Beach", "Boca Raton", "Delray Beach", "Boynton Beach", "Jupiter", "Wellington", "Palm Beach Gardens"], projectCities: ["Boca Raton", "Palm Beach Gardens", "Delray Beach"] },
] as const;

export type Area = (typeof AREAS)[number];

export const joinList = (a: readonly string[]) =>
  a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
