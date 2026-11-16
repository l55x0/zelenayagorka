"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

export function HeroInteraction({ children }: { children: ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (hero) hero.dataset.interactionReady = "true";
  }, []);

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const hero = heroRef.current;
    if (!hero) return;

    const bounds = hero.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    const normalizedX = (x - 0.5) * 2;
    const normalizedY = (y - 0.5) * 2;

    hero.style.setProperty("--hero-back-x", `${normalizedX * 3}px`);
    hero.style.setProperty("--hero-back-y", `${normalizedY * 3}px`);
    hero.style.setProperty("--hero-front-x", `${normalizedX * 6}px`);
    hero.style.setProperty("--hero-front-y", `${normalizedY * 6}px`);
    hero.style.setProperty("--hero-spot-x", `${x * 100}%`);
    hero.style.setProperty("--hero-spot-y", `${y * 100}%`);
    hero.dataset.pointerActive = "true";
  }

  function resetPointerEffects() {
    const hero = heroRef.current;
    if (!hero) return;

    hero.style.setProperty("--hero-back-x", "0px");
    hero.style.setProperty("--hero-back-y", "0px");
    hero.style.setProperty("--hero-front-x", "0px");
    hero.style.setProperty("--hero-front-y", "0px");
    hero.dataset.pointerActive = "false";
  }

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPointerEffects}
      className="hero-interactive relative isolate flex min-h-[85svh] items-start overflow-hidden lg:min-h-[90vh] lg:items-center"
    >
      {children}
    </section>
  );
}
