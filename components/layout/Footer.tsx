import Link from "next/link";

import { LogoWordmark } from "@/components/widgets/LogoWordmark";
import { footerNav } from "@/lib/data/navigation";
import { site } from "@/lib/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line-light bg-surface dark:border-line-dark dark:bg-dark-card border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="space-y-3">
          <LogoWordmark size="lg" />
          <address className="text-bark-soft dark:text-sand/80 text-sm not-italic">
            {site.address.club}
          </address>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="font-display text-bark dark:text-sand font-semibold">Телефоны</h2>
          {site.phones.map((phone) => (
            <a
              key={phone.dial}
              href={`tel:${phone.dial}`}
              className="text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light block"
            >
              {phone.display}
            </a>
          ))}
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="font-display text-bark dark:text-sand font-semibold">Связь</h2>
          <a
            href={`mailto:${site.email}`}
            className="text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light block"
          >
            {site.email}
          </a>
          <a
            href={site.maxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light block"
          >
            Написать в MAX
          </a>
          <a
            href={site.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light block"
          >
            VK
          </a>
        </div>

        <nav aria-label="Дополнительная навигация" className="space-y-2 text-sm">
          <h2 className="font-display text-bark dark:text-sand font-semibold">Информация</h2>
          {footerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-bark-soft hover:text-brand-dark dark:text-sand/80 dark:hover:text-brand-light block"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-line-light text-bark-soft dark:border-line-dark dark:text-sand/60 border-t px-4 py-6 text-center text-xs">
        © {year} {site.name}. Все права защищены.
      </div>
    </footer>
  );
}
