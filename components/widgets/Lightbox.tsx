"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/Button";
import {
  getLightboxSwipeDirection,
  getNextLightboxIndex,
  normalizeLightboxIndex,
} from "@/lib/lightbox";
import { cn } from "@/lib/cn";

export type LightboxImage = {
  src: string;
  alt: string;
  categoryLabel?: string;
};

type LightboxProps = {
  open: boolean;
  images: readonly LightboxImage[];
  initialIndex: number;
  onClose: () => void;
};

export function Lightbox({ open, images, initialIndex, onClose }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    normalizeLightboxIndex(initialIndex, images.length),
  );

  onCloseRef.current = onClose;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(normalizeLightboxIndex(initialIndex, images.length));
    }
  }, [open, initialIndex, images.length]);

  useEffect(() => {
    if (!open || !mounted || images.length === 0) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const previousOverflow = document.body.style.overflow;
    const appShell = document.getElementById("app-shell");
    const appShellWasInert = appShell?.hasAttribute("inert") ?? false;
    document.body.style.overflow = "hidden";
    appShell?.setAttribute("inert", "");

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) => getNextLightboxIndex(index, -1, images.length));
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) => getNextLightboxIndex(index, 1, images.length));
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = document.getElementById("photo-lightbox");
      const focusable = Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      const first = focusable[0];
      const last = focusable.at(-1);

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
      if (appShell && !appShellWasInert) {
        appShell.removeAttribute("inert");
      }
      previousFocusRef.current?.focus();
    };
  }, [open, mounted, images.length]);

  if (!open || !mounted || images.length === 0 || activeIndex < 0) {
    return null;
  }

  const activeImage = images[activeIndex];
  if (!activeImage) {
    return null;
  }

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => getNextLightboxIndex(index, direction, images.length));
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartXRef.current = null;

    if (startX === null || endX === undefined) {
      return;
    }

    const direction = getLightboxSwipeDirection(endX - startX);
    if (direction !== 0) {
      move(direction);
    }
  };

  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onCloseRef.current();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-3 sm:p-6"
      onClick={onBackdropClick}
    >
      <section
        id="photo-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Просмотр фотографий"
        className="relative flex h-full max-h-[90vh] w-full max-w-7xl flex-col items-center justify-center gap-3"
      >
        <div className="absolute top-0 right-0 left-0 z-10 flex min-h-11 items-center justify-between gap-3">
          <div
            data-testid="lightbox-metadata"
            className="border-brand-light/60 bg-brand-dark/85 flex min-h-11 min-w-0 items-center gap-3 rounded-2xl border px-4 py-2 text-white shadow-lg backdrop-blur-md"
          >
            {activeImage.categoryLabel ? (
              <>
                <span className="max-w-[calc(100vw-10rem)] truncate text-base font-semibold sm:max-w-none sm:text-lg">
                  {activeImage.categoryLabel}
                </span>
                <span aria-hidden="true" className="bg-brand-light/60 h-5 w-px shrink-0" />
              </>
            ) : null}
            <p
              className="shrink-0 text-base font-bold tabular-nums sm:text-lg"
              aria-live="polite"
              aria-atomic="true"
            >
              {activeIndex + 1} / {images.length}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр фотографий"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "bg-black/50 text-white hover:bg-black/75 hover:text-white",
            )}
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex min-h-0 w-full flex-1 items-center justify-center"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {images.length > 1 ? (
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Предыдущее фото"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "absolute left-0 z-10 bg-black/50 text-white hover:bg-black/75 hover:text-white sm:left-2",
              )}
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
          ) : null}
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className={cn("max-h-[90vh] max-w-[90vw] object-contain", "select-none")}
            draggable={false}
          />
          {images.length > 1 ? (
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Следующее фото"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "absolute right-0 z-10 bg-black/50 text-white hover:bg-black/75 hover:text-white sm:right-2",
              )}
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </section>
    </div>,
    document.body,
  );
}
