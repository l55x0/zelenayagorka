"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { MessageCircle, Phone, X } from "lucide-react";

import { LogoWordmark } from "@/components/widgets/LogoWordmark";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { buttonVariants } from "@/components/ui/Button";
import { mainNav, secondaryNav } from "@/lib/data/navigation";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/cn";

type MobileSheetProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileSheet({ open, onClose }: MobileSheetProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || !mounted) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const shell = document.getElementById("app-shell");
    shell?.setAttribute("inert", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!first || !last) {
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      shell?.removeAttribute("inert");
      previousFocusRef.current?.focus();
    };
  }, [open, mounted, onClose]);

  if (!open || !mounted) {
    return null;
  }

  const primaryPhone = site.phones[0];

  return createPortal(
    <div
      id="mobile-sheet"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Меню"
      className="bg-sand dark:bg-dark-card fixed inset-0 z-50 flex animate-[sheet-in_200ms_ease-out] flex-col"
    >
      <div className="border-line-light dark:border-line-dark flex items-center justify-between gap-3 border-b px-4 py-3">
        <LogoWordmark size="md" />
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть меню"
            className="text-bark hover:bg-brand/10 focus-visible:outline-brand dark:text-sand dark:hover:bg-brand/20 inline-flex size-11 items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="px-4 pt-4">
        <Link
          href="/booking"
          onClick={onClose}
          className={buttonVariants({ variant: "primary", size: "h12" })}
        >
          Забронировать
        </Link>
      </div>

      <nav aria-label="Основная навигация" className="flex-1 overflow-y-auto px-4 py-4">
        <ul className="space-y-1">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="text-bark hover:bg-brand/10 focus-visible:outline-brand dark:text-sand dark:hover:bg-brand/20 flex min-h-14 items-center rounded-xl px-3 text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="border-line-light dark:border-line-dark mt-4 space-y-1 border-t pt-4">
          {secondaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className={cn(
                  "text-bark-soft flex min-h-12 items-center rounded-xl px-3 text-base",
                  "hover:bg-brand/10 hover:text-bark focus-visible:outline-brand focus-visible:outline-2 focus-visible:outline-offset-2",
                  "dark:text-sand/70 dark:hover:bg-brand/20 dark:hover:text-sand",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-line-light dark:border-line-dark border-t px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-2">
          <a
            href={`tel:${primaryPhone?.dial ?? ""}`}
            onClick={onClose}
            className={buttonVariants({ variant: "secondary", size: "h12" })}
          >
            <Phone className="size-5" aria-hidden="true" />
            Позвонить
          </a>
          <a
            href={site.maxUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={buttonVariants({ variant: "ghost", size: "h12" })}
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Написать в MAX
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
