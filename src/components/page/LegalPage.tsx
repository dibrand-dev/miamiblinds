import { Motion } from "../home/Motion";
import home from "../home/Home.module.css";
import { Breadcrumbs } from "./Breadcrumbs";
import { LegalToc } from "./LegalToc";
import { Flag } from "./ProductSections";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { EMAIL, LOCATION, PHONE_DISPLAY, SITE_NAME } from "@/config/site";
import s from "./Page.module.css";

/** Date the texts below were last edited. Update it whenever they change. */
const UPDATED = "December 23, 2026";

type Section = { id: string; title: string; body: string[] };

const PAGES: Record<"Privacy Policy" | "Terms of Use", Section[]> = {
  "Privacy Policy": [
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: [
        `${SITE_NAME} collects the information you choose to send us through our consultation form: your name, phone number, email address (optional), city, the product you are interested in and your message. If you contact us by phone, email or WhatsApp, we also keep what you share in that conversation.`,
        "Like most websites, we also receive basic technical data when you visit, such as your browser, device, approximate location and the pages you view.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: [
        "We use your information to answer your request, schedule your free in-home consultation, prepare quotes and follow up about your project. We also use visit data to understand how the website is used and to improve it.",
        "We do not sell your personal information.",
      ],
    },
    {
      id: "cookies-and-analytics",
      title: "Cookies and analytics",
      body: [
        "This website uses Google Analytics to measure visits and how people reach us, and Google Ads measurement to count the requests that come from our advertising. These tools use cookies and similar technologies.",
        "You can block or delete cookies in your browser settings, or install Google's Analytics opt-out browser add-on. The website still works without them.",
      ],
    },
    {
      id: "sharing-of-information",
      title: "Sharing of information",
      body: [
        `We share information only with the service providers that help us run the website and answer you: hosting, database, email delivery, spam protection and analytics providers. They may use it only to provide those services to ${SITE_NAME}.`,
        "We may also disclose information when the law requires it or to protect our rights.",
      ],
    },
    {
      id: "reviews-and-testimonials",
      title: "Customer reviews and testimonials",
      body: [
        "The reviews shown on this website come from public reviews our customers left on Google. We show the name and profile photo exactly as they appear there.",
        `If you would like a review, your name or your photo removed from this website, email us at ${EMAIL} and we will remove it promptly.`,
      ],
    },
    {
      id: "data-retention",
      title: "Data retention",
      body: [
        "We keep consultation requests for as long as we need them to follow up, serve you as a customer and keep our business records. After that we delete them or remove the personal details.",
      ],
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: [
        `You can ask us to see, correct or delete the personal information we hold about you, or to stop contacting you, at any time by writing to ${EMAIL}.`,
        "This website is not directed to children under 13, and we do not knowingly collect their information.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      body: [`${SITE_NAME}, ${LOCATION}. Email ${EMAIL} or call ${PHONE_DISPLAY}.`],
    },
  ],
  "Terms of Use": [
    {
      id: "use-of-this-website",
      title: "Use of this website",
      body: [
        `By using this website you agree to these terms. You may use it for lawful purposes only, and you agree not to misuse it, interfere with it or try to access it in ways we have not intended.`,
      ],
    },
    {
      id: "quotes-and-consultations",
      title: "Quotes and consultations",
      body: [
        "The in-home consultation is free and carries no obligation. Prices, availability and lead times are confirmed in your written quote after we measure your windows. Offers shown on this website, such as our current promotion, may change or end without notice.",
        "Photos and descriptions of products are for reference. Colors and finishes can look different on your screen and in your home, so we bring samples to your consultation.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: [
        `The text, photos, videos, logo and design of this website belong to ${SITE_NAME} or its licensors. You may not copy, reproduce or reuse them without our written permission.`,
      ],
    },
    {
      id: "third-party-links",
      title: "Third-party links",
      body: [
        "This website may link to other websites, such as Google, YouTube and social networks. We do not control them and are not responsible for their content or privacy practices.",
      ],
    },
    {
      id: "disclaimer",
      title: "Disclaimer",
      body: [
        `The website is provided "as is". We work to keep the information accurate and up to date, but we do not guarantee that it is free of errors or always available. To the extent the law allows, ${SITE_NAME} is not liable for losses that result from using this website.`,
      ],
    },
    {
      id: "changes-to-these-terms",
      title: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continuing to use the website means you accept the updated terms.",
        "These terms are governed by the laws of the State of Florida.",
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      body: [`${SITE_NAME}, ${LOCATION}. Email ${EMAIL} or call ${PHONE_DISPLAY}.`],
    },
  ],
};

export function LegalPage({ name }: { name: keyof typeof PAGES }) {
  const sections: Section[] = PAGES[name];
  return (
    <main id="main">
      <Breadcrumbs page={name} />
      <section aria-label="Page title" style={{ padding: "clamp(24px,3vw,40px) 0 clamp(32px,4vw,48px)" }}>
        <div className={home.wrap}>
          <h1 className={s.legalH1}>{name}</h1>
          <p style={{ margin: "20px 0 0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px", fontSize: 16, color: "var(--fg-2)" }}>
            Last updated: {UPDATED}
            {SHOW_PLACEHOLDER_FLAGS && <Flag>Draft text: to be reviewed by Miami Blinds or its advisor</Flag>}
          </p>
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
                  {sec.body.map((t, i) => (
                    <p key={i} className={s.legalP} style={i ? { marginTop: 14 } : undefined}>{t}</p>
                  ))}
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
