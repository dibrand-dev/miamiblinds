/**
 * Featured offer on the homepage. Nothing is invented: the section shows only when
 * `title`/`text` are filled in. Later these come from the admin panel ("Featured offer").
 * Do not publish a discount or a date until Sergio confirms a real offer.
 */
type Offer = {
  eyebrow: string;
  badge: string;
  ends: string; // date only, e.g. "October 31, 2026"
};
export const OFFER = null as Offer | null;
