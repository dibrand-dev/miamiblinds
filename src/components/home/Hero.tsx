import Image from "next/image";
import { Button } from "../ui/Button";
import s from "./Home.module.css";

export function Hero() {
  return (
    <section aria-label="Introduction" className={s.hero}>
      <Image
        data-hero-img="1"
        src="/images/sample/hero.png"
        alt="Bright waterfront living room in South Florida with sheer roller shades over floor-to-ceiling windows"
        fill
        priority
        sizes="100vw"
        className={s.heroImg}
      />
      <div aria-hidden="true" className={s.heroOverlay} />
      <div className={s.heroInner}>
        <div data-reveal="1" className={s.heroCopy}>
          <div className={s.heroEyebrow}>Custom Shutters &amp; Shades · South Florida</div>
          <h1 className={s.h1}>Beautifully tailored light for South Florida homes.</h1>
          <div className={s.script}>Modern Solutions for Every Space</div>
          <p className={s.heroP}>
            Plantation shutters, roller and motorized shades, and blinds — designed, measured and installed for your home.
          </p>
          <div className={s.heroBtns}>
            <Button href="#contact" size="lg">
              Book Free In-Home Consultation
            </Button>
            <Button href="#work" size="lg" variant="outline" className={s.outlineOnHero}>
              View Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
