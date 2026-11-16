import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTitleProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  id?: string;
  className?: string;
  titleClassName?: string;
};

export function SectionTitle({
  title,
  subtitle,
  id,
  className,
  titleClassName,
}: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2
        id={id}
        className={cn(
          "font-display text-brand-deep dark:text-sand text-3xl font-bold tracking-tight md:text-4xl",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle ? <p className="text-bark-soft dark:text-sand/80 max-w-2xl">{subtitle}</p> : null}
    </div>
  );
}
