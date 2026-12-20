import Image from "next/image";
import { Button } from "../ui/Button";
import { SHOW_PLACEHOLDER_FLAGS } from "@/config/placeholders";
import s from "./Page.module.css";

export function PageHero({
  eyebrow = "Custom Shutters & Shades",
  heading,
  intro,
  accent,
  primary = { label: "Book Free Consultation", href: "/contact/" },
  secondary,
  image,
  imageAlt = "",
  imageLabel = "Hero photo",
  showMedia = true,
  clearHeader = false,
}: {
  eyebrow?: string;
  heading: string;
  intro: string;
  accent?: string;
  primary?: { label: string; href: string } | null;
  secondary?: { label: string; href: string } | null;
  image?: string;
  imageAlt?: string;
  imageLabel?: string;
  showMedia?: boolean;
  clearHeader?: boolean;
}) {
  return (
    <section aria-label="Page introduction" className={`${s.hero} ${clearHeader ? s.heroClear : ""}`}>
      <div className={s.heroGrid}>
        <div className={s.heroCopy}>
          <div className={s.eyebrow}>{eyebrow}</div>
          <h1 className={s.h1}>{heading}</h1>
          {accent && <div className={s.accent}>{accent}</div>}
          <p className={s.intro}>{intro}</p>
          {(primary || secondary) && (
            <div className={s.btns}>
              {primary && <Button href={primary.href}>{primary.label}</Button>}
              {secondary && (
                <Button href={secondary.href} variant="outline">
                  {secondary.label}
                </Button>
              )}
            </div>
          )}
        </div>
        {showMedia && (
          <div className={s.media}>
            {image ? (
              <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 900px) 600px, 100vw" />
            ) : (
              <>
                <div className={s.ph}>{imageLabel}</div>
                {SHOW_PLACEHOLDER_FLAGS && <span className={s.flag}>Placeholder photo</span>}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
