import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { ErrorPageArtwork } from "@/components/widgets/ErrorPageArtwork";
import { buttonVariants } from "@/components/ui/Button";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";

export default function NotFound() {
  const primaryPhone = site.phones[0];

  return (
    <section
      aria-labelledby="not-found-title"
      className="bg-sand-warm dark:bg-dark-bg relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-brand/10 dark:bg-brand/5 pointer-events-none absolute -top-40 -right-40 -z-10 size-[34rem] rounded-full blur-3xl"
      />
      <div className="mx-auto grid min-h-[62vh] max-w-7xl items-center gap-9 px-4 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <ErrorPageArtwork status="404" caption="Даже если путь потерялся — отдых рядом" />

        <div className="order-1 mx-auto w-full max-w-xl lg:order-2">
          <p className="text-brand-dark dark:text-brand-light border-brand/20 bg-brand/10 inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-bold tracking-[0.12em] uppercase">
            <span className="bg-brand size-2 rounded-full" aria-hidden="true" />
            Ошибка 404 · маршрут не найден
          </p>
          <h1
            id="not-found-title"
            className="font-display text-bark dark:text-sand mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Страница
            <br className="hidden sm:block" /> не найдена
          </h1>
          <p className="text-bark-soft dark:text-sand/80 mt-5 max-w-lg text-base leading-7 sm:text-lg sm:leading-8">
            Похоже, вы свернули не на ту тропинку. Проверьте адрес или возвращайтесь — мы уже
            подготовили для вас уютное место.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/"
              className={cn(
                buttonVariants(),
                "shadow-brand/15 min-h-12 rounded-2xl px-5 text-base shadow-lg",
              )}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              На главную
            </Link>
            <a
              href={`tel:${primaryPhone.dial}`}
              className={cn(buttonVariants({ variant: "secondary" }), "min-h-12 rounded-2xl px-5")}
            >
              <Phone className="size-4" aria-hidden="true" />
              Позвонить
            </a>
            <a
              href={site.maxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary" }), "min-h-12 rounded-2xl px-5")}
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Написать в MAX
              <ArrowUpRight className="size-4 opacity-70" aria-hidden="true" />
            </a>
          </div>

          <div className="border-line-light dark:border-line-dark mt-8 border-t pt-5">
            <p className="text-bark-soft dark:text-sand/65 text-sm">Или продолжите знакомство:</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <Link
                href="/cottages"
                className="text-brand-deep dark:text-brand-light decoration-brand/35 inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4 hover:decoration-current"
              >
                Коттеджи <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="text-brand-deep dark:text-brand-light decoration-brand/35 inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4 hover:decoration-current"
              >
                Услуги клуба <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
