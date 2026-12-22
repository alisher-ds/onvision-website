import React from "react";
import Link from "next/link";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = SITE_CONTENT[locale];

  const links = [
    { label: t.nav.solutions, href: localePath(locale, "/solutions") },
    { label: t.nav.manufacture, href: localePath(locale, "/solutions/manufacture") },
    { label: t.nav.retail, href: localePath(locale, "/solutions/retail") },
    { label: t.nav.horeca, href: localePath(locale, "/solutions/horeca") },
    { label: t.nav.about, href: localePath(locale, "/about") },
    { label: t.nav.contact, href: localePath(locale, "/contact") },
  ];

  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="text-[12px] text-[var(--fg-muted)]">
              {t.shared.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tech text-[11px] text-[var(--fg-subtle)]">
              <a
                href={`tel:${t.shared.phone.replace(/\s+/g, "")}`}
                className="transition-colors hover:text-[var(--fg)]"
              >
                {t.shared.phone}
              </a>
              <a
                href={`mailto:${t.shared.email}`}
                className="transition-colors hover:text-[var(--fg)]"
              >
                {t.shared.email}
              </a>
              <a
                href={t.shared.website}
                className="transition-colors hover:text-[var(--fg)]"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.onvision.uz
              </a>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[12px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
