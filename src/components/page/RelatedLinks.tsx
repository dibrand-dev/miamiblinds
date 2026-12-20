import Link from "next/link";
import { Icon } from "../Icon";
import s from "./Page.module.css";

export type RelatedItem = { title: string; text: string; href: string; label: string };

export function RelatedLinks({
  items,
  eyebrow = "Keep exploring",
  heading = "Explore more.",
}: {
  items: RelatedItem[];
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <section aria-labelledby="rel-h" className={s.rel}>
      <div className={s.relIn}>
        <div className={s.relHead}>
          <div className={s.eyebrow} style={{ marginBottom: 16 }}>{eyebrow}</div>
          <h2 id="rel-h" className={s.relH}>{heading}</h2>
        </div>
        <ul className={s.relList}>
          {items.map((c) => (
            <li key={c.href}>
              <article className={s.relCard}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link href={c.href} className={s.link}>
                  {c.label} <Icon name="arrow-right" size={16} />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
