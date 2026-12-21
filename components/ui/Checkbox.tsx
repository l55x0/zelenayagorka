"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { AnimatedMessage } from "@/components/ui/AnimatedMessage";
import { cn } from "@/lib/cn";

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  error?: string;
};

export function Checkbox({ label, error, className, id, ...props }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="space-y-1">
      <label
        htmlFor={inputId}
        className={cn(
          "text-bark dark:text-sand flex min-h-11 cursor-pointer items-center gap-3 text-sm",
          className,
        )}
      >
        <input
          id={inputId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "grid size-5 shrink-0 place-items-center rounded border transition-colors",
            "project-checkbox-indicator border-bark-soft/70 bg-surface dark:border-sand/35 dark:bg-dark-bg",
            "peer-checked:border-brand peer-checked:bg-brand dark:peer-checked:border-brand-light dark:peer-checked:bg-brand-light",
            "peer-focus-visible:outline-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2",
            "peer-disabled:opacity-60",
            error && "border-red-600 dark:border-red-500",
          )}
        />
        <span>{label}</span>
      </label>
      <AnimatedMessage
        id={errorId}
        message={error}
        className="text-sm text-red-600 dark:text-red-400"
      />
    </div>
  );
}
