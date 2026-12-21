import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { HeroAtmosphere } from "@/components/home/HeroAtmosphere";
import { HeroInteraction } from "@/components/home/HeroInteraction";
import { RevealOnLoad } from "@/components/home/RevealOnLoad";
import { buttonVariants } from "@/components/ui/Button";
import { LogoWordmark } from "@/components/widgets/LogoWordmark";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/assets";

function HeroPicture({ color, mobile = false }: { color: "light" | "dark"; mobile?: boolean }) {
  const suffix = mobile ? "-mobile" : "";
  const src = assetPath(`/images/hero/hero-${color}${suffix}`);

  return (
    <picture
      className={cn(
        "pointer-events-none absolute inset-0",
        mobile ? "m-only" : "d-only hero-parallax-back",
        color === "light" ? "block dark:hidden" : "hidden dark:block",
      )}
    >
      <source srcSet={`${src}.avif`} type="image/avif" />
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img
        src={`${src}.webp`}
        alt=""
        width={1280}
        height={853}
        fetchPriority="high"
        loading="lazy"
        decoding="async"
        className={cn(
          "absolute inset-0 size-full object-cover",
          !mobile && color === "light" && "object-top",
        )}
      />
    </picture>
  );
}

export function HomeHero() {
  return (
    <HeroInteraction>
      <HeroPicture color="light" />
      <HeroPicture color="dark" />
      <HeroPicture color="light" mobile />
      <HeroPicture color="dark" mobile />
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 z-[1]" />
      <HeroAtmosphere />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 z-[3]"
      />

      <div className="hero-copy relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-12 sm:pt-16 sm:pb-16 lg:py-24">
        <div className="max-w-2xl text-center sm:text-left">
          <RevealOnLoad className="mb-5">
            <LogoWordmark size="hero" className="mx-auto sm:mx-0" />
          </RevealOnLoad>
          <RevealOnLoad delay={90}>
            <h1 className="text-brand-deep dark:text-sand mx-auto max-w-2xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:mx-0 sm:text-5xl lg:text-6xl">
              Клуб загородного отдыха
            </h1>
          </RevealOnLoad>
          <RevealOnLoad delay={180} className="mt-5">
            <p className="text-bark dark:text-sand/90 mx-auto max-w-lg text-lg leading-relaxed sm:mx-0 sm:text-xl">
              Коттеджи и отдых у озера Таватуй — в «Зелёной Горке».
            </p>
          </RevealOnLoad>
          <RevealOnLoad delay={270} className="mt-8">
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-start">
              <Link
                href="/cottages"
                className={cn(buttonVariants({ size: "h12" }), "hero-primary-cta sm:w-auto")}
              >
                Выбрать коттедж
              </Link>
              <a
                href={site.maxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "secondary", size: "h12" }), "sm:w-auto")}
              >
                <MessageCircle size={18} aria-hidden="true" /> Написать в MAX
              </a>
            </div>
          </RevealOnLoad>
        </div>
      </div>
    </HeroInteraction>
  );
}
