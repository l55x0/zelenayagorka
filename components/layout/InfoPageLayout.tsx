import type { ReactNode } from "react";

import { TableOfContents, type TocItem } from "@/components/widgets/TableOfContents";
import { cn } from "@/lib/cn";

type InfoPageLayoutProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  sections: readonly TocItem[];
  children: ReactNode;
  showTableOfContents?: boolean;
};

export function InfoPageLayout({
  eyebrow,
  title,
  description,
  sections,
  children,
  showTableOfContents = true,
}: InfoPageLayoutProps) {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:py-14",
        showTableOfContents && "lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-10",
      )}
    >
      {showTableOfContents ? (
        <aside className="hidden lg:block">
          <TableOfContents items={sections} className="sticky top-24" />
        </aside>
      ) : null}

      <div className="min-w-0">
        <header className="mb-7 sm:mb-9">
          {eyebrow ? (
            <p className="text-brand-dark dark:text-brand-light mb-2 text-sm font-semibold tracking-wide uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-brand-deep dark:text-sand text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="text-bark-soft dark:text-sand/80 mt-4 max-w-3xl leading-relaxed">
              {description}
            </p>
          ) : null}
        </header>

        {showTableOfContents ? (
          <TableOfContents items={sections} className="mb-8 lg:hidden" />
        ) : null}
        <div className="space-y-8">{children}</div>
      </div>
    </div>
  );
}
