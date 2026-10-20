"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TabItem = {
  id: string;
  label: string;
};

type TabsProps = {
  tabs: TabItem[];
  value?: string;
  onValueChange?: (value: string) => void;
  children: Record<string, ReactNode>;
  className?: string;
};

export function Tabs({ tabs, value, onValueChange, children, className }: TabsProps) {
  const [internalValue, setInternalValue] = useState(tabs[0]?.id ?? "");
  const activeValue = value ?? internalValue;
  const tabListRef = useRef<HTMLDivElement>(null);

  const select = (id: string) => {
    if (!value) {
      setInternalValue(id);
    }
    onValueChange?.(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
      return;
    }

    event.preventDefault();

    const buttons = Array.from(
      tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [],
    );

    if (buttons.length === 0) {
      return;
    }

    const currentIndex = buttons.findIndex(
      (button) => button.getAttribute("aria-selected") === "true",
    );

    let nextIndex = currentIndex;

    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = buttons.length - 1;
    } else if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    }

    const nextButton = buttons[nextIndex];
    nextButton?.focus();

    const tab = tabs[nextIndex];
    if (tab) {
      select(tab.id);
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        ref={tabListRef}
        role="tablist"
        aria-orientation="horizontal"
        className="flex flex-wrap gap-2"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => {
          const selected = activeValue === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              className={cn(
                "font-display focus-visible:outline-brand min-h-11 rounded-xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none",
                selected
                  ? "bg-brand-dark dark:bg-brand-light text-white dark:text-[#14210B]"
                  : "text-bark-soft hover:bg-brand/10 dark:text-sand/80 dark:hover:bg-brand/20",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        if (activeValue !== tab.id) {
          return null;
        }

        return (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={0}
            className="focus-visible:outline-brand focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {children[tab.id]}
          </div>
        );
      })}
    </div>
  );
}
