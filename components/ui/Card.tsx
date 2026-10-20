import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "card-hover border-line-light bg-surface dark:border-line-dark dark:bg-dark-card rounded-2xl border p-4 shadow-xs",
        className,
      )}
      {...props}
    />
  );
}
