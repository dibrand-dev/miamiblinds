import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { Breadcrumbs } from "./Breadcrumbs";
import { LegalToc } from "./LegalToc";
import { Flag } from "./ProductSections";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Page.module.css";

const PLACEHOLDER = "Legal text to be validated by Miami Blinds or its advisor.";

type Section = { id: string; title: string; extra?: string };

const PAGES = {
  "Privacy Policy": [
    { id: "information-we-collect", title: "Information we collect" },
    { id: "how-we-use-it", title: "How we use it" },
    { id: "cookies-and-analytics", title: "Cookies and analytics" },
    { id: "sharing-of-information", title: "Sharing of information" },
    {
      id: "reviews-and-testimonials",
      title: "Customer reviews and testimonials",
      extra: "Placeholder: explain how to request removal of a review, a name or a photo, and give the contact email: [contact email to be provided by Miami Blinds].",
    },
    { id: "data-retention", title: "Data retention" },
    { id: "your-choices", title: "Your choices" },
    { id: "contact-us", title: "Contact us" },
  ],
  "Terms of Use": [
    { id: "use-of-this-website", title: "Use of this website" },
    { id: "quotes-and-consultations", title: "Quotes and consultations" },
    { id: "intellectual-property", title: "Intellectual property" },
    { id: "third-party-links", title: "Third-party links" },
    { id: "disclaimer", title: "Disclaimer" },
    { id: "changes-to-these-terms", title: "Changes to these terms" },
    { id: "contact-us", title: "Contact us" },
  ],
} satisfies Record<string, Section[]>;

export function LegalPage({ name }: { name: keyof typeof PAGES }) {
  const sections: Section[] = PAGES[name];
  return (
    <main id="main">
      <Breadcrumbs page={name} />
      <section aria-label="Page title" style={{ padding: "clamp(24px,3vw,40px) 0 clamp(32px,4vw,48px)" }}>
        <div className={home.wrap}>
          <h1 className={s.legalH1}>{name}</h1>
          {SHOW_PLACEHOLDER_FLAGS && (
            <p style={{ margin: "20px 0 0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px", fontSize: 16, color: "var(--fg-2)" }}>
              Last updated: [date] <Flag>Placeholder: last updated date</Flag>
            </p>
          )}
        </div>
      </section>
      <section aria-label={`${name} text`} style={{ padding: "0 0 clamp(72px,9vw,128px)" }}>
        <div className={home.wrap}>
          <div className={s.legalWrap}>
            <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
            <article className={s.legalDoc}>
              {sections.map((sec) => (
                <section key={sec.id} style={{ padding: "0 0 clamp(36px,4vw,52px)" }}>
                  <h2 id={sec.id}>{sec.title}</h2>
                  {SHOW_PLACEHOLDER_FLAGS && (
                    <>
                      <p className={s.legalP}>{PLACEHOLDER}</p>
                      {sec.extra && <p className={s.legalP} style={{ marginTop: 14 }}>{sec.extra}</p>}
                    </>
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>
      </section>
      <Motion />
    </main>
  );
}
