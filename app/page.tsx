import { CottageGrid, HomeCallToAction, HomeHero, MapSection, RatingCard } from "@/components/home";
import { SeasonAdvantages } from "@/components/home/SeasonAdvantages";
import { RevealOnLoad } from "@/components/home/RevealOnLoad";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section
        id="about"
        aria-labelledby="about-title"
        className="bg-surface dark:bg-dark-card scroll-mt-24 py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-4 text-center sm:gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:text-left">
          <RevealOnLoad>
            <h2
              id="about-title"
              className="text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              О клубе
            </h2>
          </RevealOnLoad>
          <RevealOnLoad delay={120} className="max-w-3xl">
            <div className="text-bark dark:text-sand/90 space-y-5 text-lg leading-8">
              <p>
                Здесь можно выбрать коттедж, узнать об услугах клуба и заранее уточнить условия
                поездки.
              </p>
              <p>
                Подробности о территории и размещении мы дополняем по мере подтверждения информации.
              </p>
            </div>
          </RevealOnLoad>
        </div>
      </section>
      <SeasonAdvantages />
      <RatingCard />
      <CottageGrid />
      <HomeCallToAction />
      <MapSection />
    </>
  );
}
