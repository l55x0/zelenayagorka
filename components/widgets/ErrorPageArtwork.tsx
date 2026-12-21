import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { Compass } from "lucide-react";

export function ErrorPageArtwork({ status, caption }: { status: "404" | "500"; caption: string }) {
  return (
    <div
      aria-hidden="true"
      className="bg-dark-bg shadow-bark/15 relative order-2 mx-auto aspect-[1.2] w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl lg:order-1 dark:shadow-black/30"
    >
      <Image
        src={assetPath("/images/cottages/cottage-2/exterior-1.webp")}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, calc(100vw - 2rem)"
        loading="eager"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101610]/90 via-[#101610]/15 to-[#101610]/10" />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-7">
        <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
          Зелёная Горка
        </span>
        <span className="font-display text-5xl leading-none font-extrabold tracking-tight text-white drop-shadow-lg sm:text-6xl">
          {status}
        </span>
      </div>
      <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 sm:right-7 sm:bottom-7 sm:left-7">
        <div className="max-w-sm text-white">
          <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
            Таватуй · Свердловская область
          </p>
          <p className="font-display mt-2 text-xl leading-tight font-semibold sm:text-2xl">
            {caption}
          </p>
        </div>
        <span className="hidden size-12 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm sm:grid">
          <Compass className="size-6" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
