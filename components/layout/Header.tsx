"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { LogoMonogram } from "@/components/widgets/LogoMonogram";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { MobileSheet } from "@/components/layout/MobileSheet";
import { buttonVariants } from "@/components/ui/Button";
import { mainNav } from "@/lib/data/navigation";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);

  const openSheet = useCallback(() => setSheetOpen(true), []);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  return (
    <>
      <header className="border-line-light bg-sand/80 dark:border-line-dark dark:bg-dark-bg/80 sticky top-0 z-40 border-b backdrop-blur">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
          <Link href="/" aria-label="На главную" className="flex items-center">
            <LogoMonogram />
          </Link>

          <nav
            aria-label="Основная навигация"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex"
          >
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium transition motion-reduce:transition-none",
                    active
                      ? "text-brand-dark dark:text-brand-light"
                      : "text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:gap-2">
            <div className="hidden items-center lg:flex">
              <Link
                href="/booking"
                className={buttonVariants({ variant: "primary", size: "compact" })}
              >
                Забронировать
              </Link>
            </div>
            <ThemeSwitcher />
            <button
              type="button"
              onClick={openSheet}
              aria-label="Открыть меню"
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              className="text-bark hover:bg-brand/10 focus-visible:outline-brand dark:text-sand dark:hover:bg-brand/20 inline-flex size-11 items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileSheet open={sheetOpen} onClose={closeSheet} />
    </>
  );
}
