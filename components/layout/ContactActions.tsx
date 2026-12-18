import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { buttonVariants } from "@/components/ui/Button";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";

const contactChipClass =
  "border-line-light bg-surface/70 text-bark-soft hover:border-brand/40 hover:bg-surface dark:border-line-dark dark:bg-dark-card/70 dark:text-sand/75 dark:hover:border-brand-light/40 dark:hover:bg-dark-card inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition motion-reduce:transition-none";

export function ContactActions({
  className,
  messengerLabel = "Написать в мессенджер",
  stackOnMobile = false,
}: {
  className?: string;
  messengerLabel?: string;
  stackOnMobile?: boolean;
}) {
  const primaryPhone = site.phones[0];

  return (
    <div
      role="group"
      aria-label="Контактные каналы"
      className={cn("flex w-full max-w-2xl flex-col items-start gap-3", className)}
    >
      <div
        className={cn(
          "flex w-full flex-wrap items-center gap-3",
          stackOnMobile && "flex-col items-stretch sm:flex-row sm:items-center",
        )}
      >
        <a
          href={`tel:${primaryPhone.dial}`}
          className={cn(
            buttonVariants(),
            "shadow-brand/10 min-h-12 max-w-full rounded-2xl px-5 text-base shadow-md",
            stackOnMobile && "w-full justify-center sm:w-auto",
          )}
        >
          <Phone className="size-4" aria-hidden="true" />
          Позвонить
        </a>
        <a
          href={site.maxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "min-h-12 max-w-full rounded-2xl px-5 text-base",
            stackOnMobile && "w-full justify-center sm:w-auto",
          )}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          {messengerLabel}
          <ArrowUpRight className="size-4 shrink-0 opacity-60" aria-hidden="true" />
        </a>
      </div>

      <div className="flex w-full flex-wrap gap-2">
        <a href={`mailto:${site.email}`} className={cn(contactChipClass, "min-w-0")}>
          <Mail className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{site.email}</span>
        </a>
        {site.vkUrl.startsWith("https://") ? (
          <a
            href={site.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={contactChipClass}
          >
            VK
            <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
          </a>
        ) : (
          <span
            title="Ссылка на страницу VK уточняется"
            aria-label="VK, ссылка уточняется"
            className={cn(contactChipClass, "text-bark-soft/70 dark:text-sand/50")}
          >
            VK
          </span>
        )}
      </div>
    </div>
  );
}
