import { Faq, FaqJsonLd, type FaqItem } from "./Faq";
import { getFaqs } from "@/lib/content";

/** Server wrapper: the page's built-in questions plus any added in the admin for this path, with matching JSON-LD. */
export async function PageFaq({ path, items, heading, ...rest }: { path: string; items: FaqItem[]; heading: string; eyebrow?: string; intro?: string; firstOpen?: boolean }) {
  const extra: FaqItem[] = path ? (await getFaqs()).filter((f) => f.page === path).map((f) => ({ q: f.q, a: f.a })) : [];
  const all = [...items, ...extra.filter((e) => !items.some((i) => i.q === e.q))];
  return (
    <>
      <Faq items={all} heading={heading} {...rest} />
      <FaqJsonLd items={all.filter((f) => !f.placeholder)} />
    </>
  );
}
