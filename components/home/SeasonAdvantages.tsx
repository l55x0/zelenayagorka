"use client";

import { useState, type KeyboardEvent } from "react";
import { MapPin, Snowflake, Sun, Trees, Waves, type LucideIcon } from "lucide-react";

import { RevealOnLoad } from "@/components/home/RevealOnLoad";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";

const seasons = ["Лето", "Зима", "Всесезонно"] as const;
type Season = (typeof seasons)[number];

type Advantage = { title: string; text: string; icon: LucideIcon };

const advantages: Record<Season, Advantage[]> = {
  Лето: [
    { title: "Озеро Таватуй", text: "Отдых рядом с озером и уральской природой.", icon: Waves },
    { title: "Коттеджи", text: "Выберите один из четырёх коттеджей клуба.", icon: Trees },
    { title: "Услуги", text: "Дополнительные услуги собраны в отдельном каталоге.", icon: Sun },
    {
      title: "На свежем воздухе",
      text: "Планируйте отдых на природе в своём ритме.",
      icon: MapPin,
    },
  ],
  Зима: [
    { title: "Зимний отдых", text: "Уточняйте сезонные условия перед поездкой.", icon: Snowflake },
    { title: "Коттеджи", text: "Информация о коттеджах и ценах — в каталоге.", icon: Trees },
    {
      title: "Праздничные цены",
      text: "Специальные периоды вынесены в отдельный раздел.",
      icon: Sun,
    },
    { title: "Связь с клубом", text: "Уточните детали у менеджера до бронирования.", icon: MapPin },
  ],
  Всесезонно: [
    { title: "Четыре коттеджа", text: "Сравните варианты размещения в каталоге.", icon: Trees },
    { title: "Озеро Таватуй", text: "Клуб расположен у озера Таватуй.", icon: Waves },
    { title: "Услуги клуба", text: "Посмотрите доступные услуги и их условия.", icon: Sun },
    {
      title: "Актуальные условия",
      text: "Цены и сезонные детали уточняйте перед поездкой.",
      icon: MapPin,
    },
  ],
};

export function SeasonAdvantages() {
  const [activeSeason, setActiveSeason] = useState<Season>("Лето");
  const [hasChangedSeason, setHasChangedSeason] = useState(false);

  function selectSeason(season: Season) {
    if (season === activeSeason) return;
    setActiveSeason(season);
    setHasChangedSeason(true);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = seasons.indexOf(activeSeason);
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % seasons.length;
        break;
      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + seasons.length) % seasons.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = seasons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextSeason = seasons[nextIndex];
    selectSeason(nextSeason);
    document.getElementById(`season-tab-${nextIndex}`)?.focus();
  }

  return (
    <section
      id="advantages"
      aria-labelledby="advantages-title"
      className="bg-sand-warm dark:bg-dark-bg scroll-mt-24 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <RevealOnLoad className="max-w-xl text-center lg:text-left">
            <SectionTitle
              id="advantages-title"
              className="max-w-xl space-y-3"
              titleClassName="lg:text-5xl"
              title="Сезонные преимущества"
              subtitle="Меняйте сезон — меняйте сценарий отдыха."
            />
          </RevealOnLoad>

          <RevealOnLoad delay={120} className="w-full shrink-0 sm:w-fit">
            <div
              className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card flex w-full shrink-0 gap-1 rounded-full border p-1 shadow-sm sm:w-fit"
              role="tablist"
              aria-label="Выбрать сезон"
            >
              {seasons.map((season, index) => {
                const SeasonIcon = season === "Лето" ? Sun : season === "Зима" ? Snowflake : null;

                return (
                  <button
                    key={season}
                    id={`season-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={activeSeason === season}
                    aria-controls="season-panel"
                    tabIndex={activeSeason === season ? 0 : -1}
                    onClick={() => selectSeason(season)}
                    onKeyDown={handleTabKeyDown}
                    className={`font-display focus-visible:outline-brand inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-2 sm:px-5 sm:text-sm ${
                      activeSeason === season
                        ? "bg-brand-dark dark:bg-brand-light text-white dark:text-[#14210B]"
                        : "text-bark-soft dark:text-sand/75 hover:text-bark dark:hover:text-sand"
                    }`}
                  >
                    {SeasonIcon ? (
                      <SeasonIcon className="size-4 shrink-0" aria-hidden="true" />
                    ) : null}
                    {season}
                  </button>
                );
              })}
            </div>
          </RevealOnLoad>
        </div>

        <div
          id="season-panel"
          role="tabpanel"
          aria-labelledby={`season-tab-${seasons.indexOf(activeSeason)}`}
          tabIndex={0}
          className="mt-6 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:mt-8 sm:gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {advantages[activeSeason].map(({ title, text, icon: Icon }, index) => (
            <div
              key={`${activeSeason}-${title}`}
              className={`h-full ${hasChangedSeason ? "season-card-enter" : "load-reveal"}`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <Card className="h-full min-h-56 p-4 text-center sm:min-h-60 sm:p-5 lg:p-6 lg:text-left">
                <div className="bg-brand/10 dark:bg-brand/15 text-brand-dark dark:text-brand-light mx-auto mb-4 grid size-12 place-items-center rounded-2xl lg:mx-0">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-bark dark:text-sand text-base font-bold sm:text-lg">{title}</h3>
                <p className="text-bark-soft dark:text-sand/75 mt-2 text-sm leading-relaxed">
                  {text}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
