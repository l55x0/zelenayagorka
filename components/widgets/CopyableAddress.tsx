"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";

function copyWithLegacyApi(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-1000px";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    textarea.remove();
  }
}

export function CopyableAddress({ address }: { address: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "idle") {
      return;
    }

    const dismissOnOutsidePointer = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setStatus("idle");
      }
    };

    document.addEventListener("pointerdown", dismissOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePointer);
  }, [status]);

  const copyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else if (!copyWithLegacyApi(address)) {
        throw new Error("Clipboard API is unavailable");
      }
      setStatus("copied");
    } catch {
      try {
        setStatus(copyWithLegacyApi(address) ? "copied" : "failed");
      } catch {
        setStatus("failed");
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <address className="not-italic">
        <button
          type="button"
          onClick={copyAddress}
          aria-label={`Скопировать адрес базы: ${address}`}
          title="Нажмите, чтобы скопировать адрес"
          className="text-bark dark:text-sand focus-visible:outline-brand hover:bg-brand/5 flex min-h-16 w-full items-center gap-4 rounded-2xl p-5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] motion-reduce:transition-none sm:p-6"
        >
          <MapPin
            className="text-brand-dark dark:text-brand-light size-6 shrink-0"
            aria-hidden="true"
          />
          <span className="flex-1 text-lg leading-relaxed">{address}</span>
          {status === "copied" ? (
            <Check
              className="text-brand-dark dark:text-brand-light size-5 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Copy className="text-bark-soft dark:text-sand/70 size-5 shrink-0" aria-hidden="true" />
          )}
        </button>
      </address>
      {status !== "idle" ? (
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "calculator-result-update pointer-events-none absolute top-3 left-3 z-10 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg",
            status === "copied"
              ? "border-brand/30 bg-surface text-brand-deep dark:border-brand-light/30 dark:bg-dark-card dark:text-brand-light"
              : "dark:bg-dark-card border-red-300 bg-white text-red-700 dark:border-red-400/40 dark:text-red-300",
          )}
        >
          {status === "copied" ? (
            <>
              <Check className="size-4 shrink-0" aria-hidden="true" />
              <span>Адрес скопирован</span>
            </>
          ) : (
            <span>Не удалось скопировать адрес. Выделите его и скопируйте вручную.</span>
          )}
        </p>
      ) : null}
    </div>
  );
}
