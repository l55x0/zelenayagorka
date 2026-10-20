import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "border-brand/30 bg-brand/10 text-brand-dark dark:border-brand-light/30 dark:bg-brand-light/10 dark:text-brand-light inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium",
        className,
      )}
      {...props}
    />
  );
}
