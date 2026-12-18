"use client";

import { useEffect, useState } from "react";
import { ArrowRight, List } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { getActiveTocId } from "@/lib/toc";

export type TocItem = {
  id: string;
  title: string;
};

type TableOfContentsProps = {
  items: readonly TocItem[];
  className?: string;
};

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const positions = items.flatMap(({ id }) => {
          const section = document.getElementById(id);
          return section ? [{ id, top: section.getBoundingClientRect().top }] : [];
        });

        const nextActiveId = getActiveTocId(positions);
        if (nextActiveId) {
          setActiveId(nextActiveId);
        }
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Содержание страницы" className={className}>
      <div className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card rounded-2xl border p-3 shadow-sm sm:p-4">
        <h2 className="font-display text-bark dark:text-sand mb-3 flex items-center gap-2.5 px-2 text-sm font-bold">
          <span className="bg-brand/10 dark:bg-brand/20 grid size-8 shrink-0 place-items-center rounded-lg">
            <List className="text-brand-dark dark:text-brand-light size-4" aria-hidden="true" />
          </span>
          Содержание
        </h2>
        <ol className="space-y-1">
          {items.map((item) => {
            const active = activeId === item.id;

            return (
              <li key={item.id}>
                <Link
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "focus-visible:outline-brand group flex min-h-11 items-center gap-3 rounded-xl border-l-2 px-3 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
                    active
                      ? "border-brand-dark bg-brand/10 text-brand-dark dark:border-brand-light dark:bg-brand/20 dark:text-brand-light font-semibold"
                      : "text-bark-soft hover:bg-sand-warm hover:text-bark dark:text-sand/70 dark:hover:bg-dark-bg dark:hover:text-sand border-transparent",
                  )}
                >
                  <span className="min-w-0 flex-1 leading-snug">{item.title}</span>
                  {active ? (
                    <ArrowRight
                      className="text-brand-dark dark:text-brand-light size-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
