"use client";

import { useEffect } from "react";

/**
 * Reveal-on-scroll and the hero zoom-in from the design. Content is fully visible and readable
 * without JavaScript; this only adds the entrance motion, and never runs with reduced motion.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hero = document.querySelector<HTMLElement>("[data-hero-img]");
    if (hero) {
      hero.style.transform = "scale(1.06)";
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          hero.style.transition = "transform 2800ms cubic-bezier(.2,.7,.2,1)";
          hero.style.transform = "scale(1)";
        }),
      );
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "none";
            io.unobserve(el);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = "opacity 900ms cubic-bezier(.2,.7,.2,1), transform 900ms cubic-bezier(.2,.7,.2,1)";
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
