"use client";

import { useId, type InputHTMLAttributes } from "react";
import { AnimatedMessage } from "@/components/ui/AnimatedMessage";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ label, error, className, id, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="space-y-1">
      <label htmlFor={inputId} className="text-bark dark:text-sand block text-sm font-medium">
        {label}
        {props.required ? <span className="ml-1 text-red-600 dark:text-red-400">*</span> : null}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "bg-surface text-bark placeholder:text-bark-soft focus-visible:outline-brand dark:bg-dark-card dark:text-sand min-h-11 w-full rounded-xl border px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2",
          error ? "border-red-600 dark:border-red-500" : "border-line-light dark:border-line-dark",
          className,
        )}
        {...props}
      />
      <AnimatedMessage
        id={errorId}
        message={error}
        className="text-sm text-red-600 dark:text-red-400"
      />
    </div>
  );
}
