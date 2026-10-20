"use client";

import { useId, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
};

export function Select({ label, error, className, id, children, ...props }: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="space-y-1">
      <label htmlFor={selectId} className="text-bark dark:text-sand block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "bg-surface text-bark focus-visible:outline-brand dark:bg-dark-card dark:text-sand min-h-11 w-full appearance-none rounded-xl border px-3 py-2 pr-10 text-base focus-visible:outline-2 focus-visible:outline-offset-2",
            error
              ? "border-red-600 dark:border-red-500"
              : "border-line-light dark:border-line-dark",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="text-bark-soft dark:text-sand/70 pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2"
          aria-hidden="true"
        />
      </div>
      {error ? (
        <p id={errorId} className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
