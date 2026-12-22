import home from "../home/Home.module.css";
import {
  Band,
  BoxGrid,
  DedicatedPage,
  Flag,
  GEN,
  IconGrid,
  PH,
  ProjectsSection,
  realProjectItems,
  SplitHead,
  StepsSection,
  SwatchGrid,
  type IconItem,
  type ProjectItem,
  type Swatch,
} from "./ProductSections";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import { CATALOG, CITIES_LINE, type ProductName } from "@/content/products";
import type { FaqItem } from "./Faq";
import type { RelatedItem } from "./RelatedLinks";
import Link from "next/link";
import s from "./Page.module.css";
import { Icon } from "../Icon";

const rel = (...names: ProductName[]): RelatedItem[] =>
  names.map((n) => ({ title: n, text: CATALOG[n].text, href: CATALOG[n].href, label: `Explore ${n}` }));

const CITY_FAQ: FaqItem = {
  q: "Do you serve my city?",
  a: `We serve Miami-Dade, Broward and Palm Beach counties. That includes ${CITIES_LINE}.`,
};

const REPAIR_FAQ: FaqItem = {
  q: "Do you repair existing shutters, blinds and shades?",
  a: "Yes. We repair plantation shutters, blinds and shades, whether or not we installed them. Send us a message or call, and we will take a look and tell you what can be fixed.",
};

/* ------------------------------------------------------------------ Plantation Shutters */

export async function PlantationShuttersPage() {
  const benefits: IconItem[] = [
    { icon: "sun", title: "Precise light control", text: "Tilt the louvers to cut glare or let the light in." },
    { icon: "eye-off", title: "Privacy when you want it", text: "Go from open to private with a single adjustment." },
    { icon: "gem", title: "A timeless look", text: "Timeless architecture for every window." },
    { icon: "shield-check", title: "Built for South Florida living", text: "Quality materials built for South Florida living." },
  ];
  const real = await realProjectItems("Plantation Shutters");
  const sample: ProjectItem[] = [
    { city: "Coral Springs", room: "Living Rooms", caption: "Classic white shutters for a sunny family room." },
    ...["Coral Gables", "Boca Raton", "Weston", "Aventura", "Delray Beach"].map((city) => ({
      city,
      room: "Living Rooms",
      caption: "Placeholder caption: describe the room and the window.",
    })),
  ];
  const faq: FaqItem[] = [
    { q: "What are plantation shutters?", a: "Plantation shutters are custom-made interior shutters with adjustable louvers, designed for precise light control and privacy. Miami Blinds designs, measures and installs them for homes in South Florida." },
    { q: "Are plantation shutters custom made?", a: "Yes. Every set is custom made to your exact windows. We measure each window precisely, and our own team installs them." },
    { q: "How do I control light and privacy?", a: "You adjust the louvers. Open them for light and a view, tilt them to cut glare, or close them for privacy. During your free in-home consultation we bring samples so you can see them in your own light." },
    { q: "How long does it take from order to installation?", a: `${PH} Your free in-home consultation is the first step, followed by measurement and installation.`, placeholder: true },
    { q: "How much do plantation shutters cost?", a: `${PH} The in-home consultation is free and comes with no obligation.`, placeholder: true },
    CITY_FAQ,
  ];
  return (
    <DedicatedPage
      name="Plantation Shutters"
      h1="Custom Plantation Shutters in South Florida"
      intro="Timeless architecture for every window, with precise light control. Custom made to your exact openings and installed by our own team."
      heroImage="/images/products/plantation-shutters-arched-window.jpg"
      heroImageAlt="White plantation shutters fitted to an arched window and side panels in a living room"
      projectsHref="/projects/plantation-shutters/"
      answerHeading="What are plantation shutters?"
      answerText="Plantation shutters are custom-made interior shutters with adjustable louvers that open for light and close for privacy. Each set is made to the exact size of your window. They suit homeowners who want light control, privacy and a classic look."
      faq={faq}
      faqHeading="Plantation shutter questions."
      related={rel("Roller Shades", "Motorized Shades", "Wood and Faux-Wood Blinds")}
    >
      <Band id="ben-h" tint top>
        <SplitHead
          eyebrow="Why plantation shutters"
          id="ben-h"
          heading="Light and privacy in your hands."
          text="Plantation shutters do more than look good. They put light control and privacy in your hands, with materials built for South Florida living."
        />
        <IconGrid items={benefits} />
      </Band>
      <ProjectsSection product="Plantation Shutters" allHref="/projects/plantation-shutters/" items={real.length ? real : sample} />
      <StepsSection />
    </DedicatedPage>
  );
}

/* ------------------------------------------------------------------ Roller Shades */

const ROLLER_FABRICS: Swatch[] = [
  { name: "Harbor Weave", kicker: "Sheer", sub: "Sea Glass · Coastal", tone: "#B9D3CC", pattern: "weave" },
  { name: "Sandbar", kicker: "Sheer", sub: "Warm Sand · Coastal", tone: "#D8C9AE", pattern: "none" },
  { name: "Palm Shade", kicker: "Sheer", sub: "Soft White", tone: "#F1EEE8", pattern: "weave" },
  { name: "Morning Haze", kicker: "Light filtering", sub: "Pearl Gray · Everglades", tone: "#CFD3D6", pattern: "weave" },
  { name: "Driftwood", kicker: "Light filtering", sub: "Taupe · Everglades", tone: "#B5A794", pattern: "none" },
  { name: "Citrus Grove", kicker: "Light filtering", sub: "Pale Citron", tone: "#E4DBA6", pattern: "none" },
  { name: "Night Tide", kicker: "Blackout", sub: "Deep Navy · Coastal", tone: "#2B3A52", pattern: "weave" },
  { name: "Coal Reef", kicker: "Blackout", sub: "Charcoal", tone: "#3C3F44", pattern: "none" },
];

export async function RollerShadesPage() {
  const real = await realProjectItems("Roller Shades");
  const levels = [
    { icon: "sun", title: "Sheer", text: "Soft daylight comes through while the fabric cuts glare and keeps your view.", flag: true },
    { icon: "eye", title: "Light filtering", text: "Daylight is softened and you get more privacy, without darkening the room.", flag: true },
    { icon: "eye-off", title: "Blackout", text: "Blocks the light for rooms where you want it dark and private.", flag: true },
  ] as const;
  const rooms: IconItem[] = [
    { icon: "sun", title: "Living rooms", text: "Cut glare on big windows and keep the view." },
    { icon: "eye-off", title: "Bedrooms", text: "Blackout fabrics for rest, sheer ones for daytime." },
    { icon: "eye", title: "Home offices", text: "Steady, comfortable light for working at a screen." },
    { icon: "house", title: "Kitchens", text: "A clean, simple shade that is easy to live with." },
  ];
  const faq: FaqItem[] = [
    { q: "What are roller shades?", a: "Roller shades are custom-made shades of flat fabric that wind onto a roller as they rise. You can operate them by hand or with a motor." },
    { q: "What is the difference between sheer, light-filtering and blackout?", a: `Sheer fabrics let soft daylight through, light-filtering fabrics add privacy while still letting light in, and blackout fabrics block the light. ${GEN}`, placeholder: true },
    { q: "Can roller shades be motorized?", a: "Yes. Roller shades can run on a motor so you can control them from a remote, your phone or your voice. See our", linkHref: "/motorized-shades/", linkLabel: "motorized shades", aAfter: "." },
    { q: "How do I choose a fabric?", a: `${GEN} Bring your favorites to your free in-home consultation and we will help you choose.`, placeholder: true },
    REPAIR_FAQ,
  ];
  return (
    <DedicatedPage
      name="Roller Shades"
      h1="Roller Shades in South Florida"
      intro="Clean lines that cut glare and heat while keeping your view."
      heroImage="/images/products/blackout-roller-shades-primary-bedroom.jpg"
      heroImageAlt="Blackout roller shades on every window of a bright primary bedroom"
      projectsHref="/projects/roller-shades/"
      answerHeading="What are roller shades?"
      answerText="Roller shades are custom-made shades of flat fabric that wind onto a roller as they rise. You can choose sheer, light-filtering or blackout fabrics, and operate them by hand or with a motor. Each one is made to the exact size of your window and installed by our own team."
      answerFlag="Copy to be confirmed by Miami Blinds"
      faq={faq}
      faqHeading="Roller shade questions."
      related={rel("Motorized Shades", "Zebra Shades", "Wood and Faux-Wood Blinds")}
    >
      <Band id="lp-h">
        <SplitHead
          eyebrow="Light and privacy"
          id="lp-h"
          heading="Choose your level of light and privacy."
          text="Three kinds of fabric, from soft daylight to full darkness. Pick the one that suits each room."
        />
        <BoxGrid items={[...levels]} flag="Copy to be confirmed by Miami Blinds" />
      </Band>
      <Band id="fab-h" tint>
        <SplitHead
          eyebrow="Fabrics"
          id="fab-h"
          heading="Roller shade fabrics."
          text="A sample of the fabrics you can choose. Bring your favorites to your free in-home consultation."
        />
        {SHOW_PLACEHOLDER_FLAGS && <p style={{ margin: "0 0 24px" }}><Flag>Sample data</Flag></p>}
        <SwatchGrid items={ROLLER_FABRICS} label="swatch" />
      </Band>
      <Band id="mot-h">
        <div data-reveal="1" className={home.head}>
          <div style={{ maxWidth: 640 }}>
            <div className={home.eyebrow}>Motorization</div>
            <h2 id="mot-h" className={home.h2}>Pair them with motorization.</h2>
            <p className={home.lead} style={{ margin: "24px 0 0", maxWidth: 560 }}>
              Roller shades can run on a motor, so you can open, close and schedule them from a remote, your phone or your voice.
            </p>
          </div>
          <Link href="/motorized-shades/" className={home.link} style={{ borderBottom: "1px solid var(--brand-primary)" }}>
            See motorized shades <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Band>
      <Band id="rooms-h" tint>
        <SplitHead
          eyebrow="Rooms"
          id="rooms-h"
          heading="Where roller shades work best."
          text="Simple, clean and easy to live with in the rooms you use every day."
        />
        <IconGrid items={rooms} />
      </Band>
      {real.length > 0 && <ProjectsSection product="Roller Shades" allHref="/projects/roller-shades/" items={real} />}
    </DedicatedPage>
  );
}

/* ------------------------------------------------------------------ Motorized Shades */

export async function MotorizedShadesPage() {
  const controls = [
    { icon: "power", title: "Remote", text: "Open or close your shades at the touch of a button." },
    { icon: "smartphone", title: "Phone", text: "Control every shade from your phone." },
    { icon: "mic", title: "Voice", text: "Open and close your shades with your voice.", flag: true },
    { icon: "calendar-clock", title: "Schedules", text: "Set your shades to open and close on their own." },
  ] as const;
  const benefits: IconItem[] = [
    { icon: "eye-off", title: "Privacy on Demand", text: "Go from open to private in a single touch." },
    { icon: "wifi", title: "Smart Home Ready", text: "Motorized options that work with your smart home." },
    { icon: "thermometer", title: "Heat Reduction", text: "Keep rooms cooler through the hottest hours." },
    { icon: "eye", title: "Glare Control", text: "Comfortable screens and a clear view, all day." },
  ];
  const I = "/images/sample/";
  const real = await realProjectItems("Motorized Shades");
  const sample: ProjectItem[] = [
    { img: `${I}living-b.png`, room: "Living Rooms", city: "Fort Lauderdale", caption: "Floor-to-ceiling sun screens frame the water without the glare." },
    { img: `${I}bath-b.png`, room: "Bathrooms", city: "Boca Raton", caption: "Privacy on demand for a spa-like bath." },
    { img: `${I}bed-a.png`, room: "Bedrooms", city: "Miami Beach", caption: "One touch from bright to private." },
    { img: `${I}kitchen-a.png`, room: "Dining Rooms", city: "Doral", caption: "Shades that rise with the evening light." },
    { room: "Living Rooms", city: "Weston", caption: "Placeholder caption: describe the room and the window." },
    { room: "Bedrooms", city: "Jupiter", caption: "Placeholder caption: describe the room and the window." },
  ];
  const faq: FaqItem[] = [
    { q: "What are motorized shades?", a: "Motorized shades are custom-made shades that open and close with a motor. You control them from a remote, your phone or your voice, and you can set them to a schedule." },
    { q: "How do I control them?", a: "You can use a remote, your phone or your voice, and you can schedule your shades to open and close on their own." },
    { q: "Do they work with my smart home?", a: "Motorized options work with your smart home. Supported platforms: to be confirmed by Miami Blinds.", placeholder: true },
    { q: "How are they powered?", a: `${PH} Ask us about power options during your free in-home consultation.`, placeholder: true },
    { q: "Can any shade be motorized?", a: `${PH} Ask us about your windows during your free in-home consultation.`, placeholder: true },
    { q: "How long does installation take?", a: `${PH} Your free in-home consultation is the first step, followed by measurement and installation.`, placeholder: true },
  ];
  return (
    <DedicatedPage
      name="Motorized Shades"
      h1="Custom Motorized Shades in South Florida"
      intro="Open, close and schedule every shade from a remote, your phone or your voice."
      heroImage="/images/sample/motorized.png"
      heroImageAlt="Motorized roller shades lowered over sliding glass doors with a waterfront view"
      projectsHref="/projects/motorized-shades/"
      answerHeading="What are motorized shades?"
      answerText="Motorized shades are custom-made shades that open, close and run on a schedule from a remote, your phone or your voice. They suit large windows, hard-to-reach windows and smart-home owners. Each one is made to the exact size of your window and installed by our own team."
      faq={faq}
      faqHeading="Motorized shade questions."
      related={[
        ...rel("Roller Shades", "Plantation Shutters"),
        { title: "Contact", text: "Tell us about your windows and book your free in-home consultation.", href: "/contact/", label: "Contact Miami Blinds" },
      ]}
    >
      <Band id="ctl-h">
        <SplitHead
          eyebrow="Control"
          id="ctl-h"
          heading="Ways to control them."
          text="Light and privacy at the touch of a button, a phone or your voice. Pick the way that suits each room."
        />
        <BoxGrid items={[...controls]} flag="Supported platforms: to be confirmed" />
      </Band>
      <Band id="ben-h" tint>
        <SplitHead
          eyebrow="Why motorized shades"
          id="ben-h"
          heading="Comfort at the touch of a button."
          text="Control the light, the heat and your privacy without leaving your seat."
        />
        <IconGrid items={benefits} />
      </Band>
      <ProjectsSection product="Motorized Shades" allHref="/projects/motorized-shades/" items={real.length ? real : sample} />
    </DedicatedPage>
  );
}

/* ------------------------------------------------------------------ Wood and Faux-Wood Blinds */

const FINISHES: Swatch[] = [
  { name: "Natural Oak", kicker: "Real wood", sub: "Slat size to be confirmed", tone: "#C9A877", pattern: "slats" },
  { name: "Espresso", kicker: "Real wood", sub: "Slat size to be confirmed", tone: "#4A3629", pattern: "slats" },
  { name: "Driftwood Gray", kicker: "Real wood", sub: "Slat size to be confirmed", tone: "#A9A397", pattern: "slats" },
  { name: "Classic White", kicker: "Faux wood", sub: "Slat size to be confirmed", tone: "#F2F0EA", pattern: "slats" },
  { name: "Warm Maple", kicker: "Faux wood", sub: "Slat size to be confirmed", tone: "#D6B58C", pattern: "slats" },
  { name: "Dark Walnut", kicker: "Faux wood", sub: "Slat size to be confirmed", tone: "#5C4433", pattern: "slats" },
];

export async function WoodBlindsPage() {
  const real = await realProjectItems("Wood and Faux-Wood Blinds");
  const compare = [
    { id: "cmp-wood", title: "Real wood", points: ["A natural grain and a warm, classic look.", "A good fit for dry, interior rooms.", "Slats tilt for precise control of light and privacy.", "Made to the exact size of your window."] },
    { id: "cmp-faux", title: "Faux wood", points: ["A wood look in a material made for everyday use.", "A practical choice for rooms with more humidity, like kitchens.", "Slats tilt for precise control of light and privacy.", "Made to the exact size of your window."] },
  ];
  const rooms: IconItem[] = [
    { icon: "sun", title: "Living rooms", text: "A classic look with light control for large windows." },
    { icon: "eye-off", title: "Bedrooms", text: "Close the slats for privacy, tilt them for soft light." },
    { icon: "house", title: "Kitchens", text: "Easy tilt control over the sink and the table." },
    { icon: "eye", title: "Home offices", text: "Adjust the light across the day without leaving your desk." },
  ];
  const faq: FaqItem[] = [
    { q: "What are wood and faux-wood blinds?", a: "They are horizontal blinds made of real wood or a wood-look material. The slats tilt to control light and privacy, and the blind raises and lowers as a stack." },
    { q: "What is the difference between real wood and faux wood?", a: `Real wood has a natural grain and a warm look. Faux wood looks like wood and is made for everyday use. ${GEN}`, placeholder: true },
    { q: "Can I use them in a kitchen or a bathroom?", a: `${GEN} Ask us about the right material for each room during your free in-home consultation.`, placeholder: true },
    { q: "Are they made to fit my windows?", a: "Yes. Every blind is made to the exact size of your window and installed by our own team." },
    REPAIR_FAQ,
  ];
  return (
    <DedicatedPage
      name="Wood and Faux-Wood Blinds"
      h1="Wood and Faux-Wood Blinds in South Florida"
      intro="Wood and faux-wood classics with easy, precise tilt control."
      heroImage="/images/products/wood-blinds-arched-window-office.jpg"
      heroImageAlt="Wood blinds fitted to an arched window in a home office"
      projectsHref="/projects/wood-faux-wood-blinds/"
      answerHeading="What are wood and faux-wood blinds?"
      answerText="Wood and faux-wood blinds are horizontal blinds made of real wood or a wood-look material. The slats tilt to let light in or close for privacy, and they raise and lower as a stack. Each one is made to the exact size of your window and installed by our own team."
      answerFlag="Copy to be confirmed by Miami Blinds"
      faq={faq}
      faqHeading="Wood and faux-wood blind questions."
      related={rel("Plantation Shutters", "Roller Shades", "Zebra Shades")}
      contactProduct="Blinds"
    >
      <Band id="cmp-h">
        <SplitHead
          eyebrow="Compare"
          id="cmp-h"
          heading="Real wood or faux wood: how to choose."
          text="Both give you classic horizontal slats and precise tilt control. Here is how they differ."
        />
        {SHOW_PLACEHOLDER_FLAGS && <p style={{ margin: "0 0 24px" }}><Flag>Copy to be confirmed by Miami Blinds</Flag></p>}
        <div className={s.cmpGrid}>
          {compare.map((c) => (
            <section key={c.id} data-reveal="1" aria-labelledby={c.id} className={s.cmpCard}>
              <h3 id={c.id} className={s.cmpH}>{c.title}</h3>
              <ul className={s.cmpList}>
                {c.points.map((pt) => (
                  <li key={pt} className={s.cmpItem}>
                    <span className={s.cmpCheck}><Icon name="check" size={16} /></span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Band>
      <Band id="fin-h" tint>
        <SplitHead
          eyebrow="Options"
          id="fin-h"
          heading="Slat sizes and finishes."
          text="A sample of the choices. Bring your favorites to your free in-home consultation."
        />
        {SHOW_PLACEHOLDER_FLAGS && <p style={{ margin: "0 0 24px" }}><Flag>Sample data</Flag></p>}
        <SwatchGrid items={FINISHES} label="finish swatch" />
      </Band>
      <Band id="rooms-h">
        <SplitHead
          eyebrow="Rooms"
          id="rooms-h"
          heading="Where they work best."
          text="Classic slats suit many rooms. Here are four where they shine."
        />
        <IconGrid items={rooms} />
      </Band>
      {real.length > 0 && <ProjectsSection product="Wood and Faux-Wood Blinds" allHref="/projects/wood-faux-wood-blinds/" items={real} />}
    </DedicatedPage>
  );
}
