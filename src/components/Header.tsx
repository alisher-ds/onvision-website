"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { OnvisionLogo } from "./OnvisionLogo";
import { useTheme } from "./ThemeProvider";
import {
  Locale,
  localePath,
  SITE_CONTENT,
  switchLocalePath,
} from "@/data/content";
import { LEICA_EASE } from "./Motion";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const t = SITE_CONTENT[locale];
  const pathname = usePathname() || "/";
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const solutionsRoot = localePath(locale, "/solutions");
  const aboutHref = localePath(locale, "/about");
  const contactHref = localePath(locale, "/contact");
  const homeHref = localePath(locale, "/");

  const isSolutionsActive =
    pathname === solutionsRoot || pathname.startsWith(`${solutionsRoot}/`);
  const isAboutActive = pathname === aboutHref;
  const isContactActive = pathname === contactHref;

  const locales: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "uz", label: "UZ" },
    { code: "ru", label: "RU" },
  ];

  const solutionItems = [
    {
      num: "00",
      title: t.nav.solutionsOverview,
      sub: "",
      href: solutionsRoot,
    },
    {
      num: "01",
      title: t.nav.manufacture,
      sub: t.nav.manufactureSub,
      href: localePath(locale, "/solutions/manufacture"),
    },
    {
      num: "02",
      title: t.nav.retail,
      sub: t.nav.retailSub,
      href: localePath(locale, "/solutions/retail"),
    },
    {
      num: "03",
      title: t.nav.horeca,
      sub: t.nav.horecaSub,
      href: localePath(locale, "/solutions/horeca"),
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 lg:h-[72px] lg:px-12">
        <Link
          href={homeHref}
          className="inline-flex shrink-0 items-center text-[var(--fg)] transition-opacity hover:opacity-85"
          aria-label="Onvision"
        >
          <OnvisionLogo className="h-[26px] w-auto lg:h-[30px]" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1.5 text-[13px] tracking-[0.02em] transition-colors ${
                isSolutionsActive
                  ? "text-[var(--fg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              <span className={isSolutionsActive ? "border-b border-[var(--accent)] pb-0.5" : ""}>
                {t.nav.solutions}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 stroke-[1.5] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: LEICA_EASE }}
                  className="absolute left-0 top-full w-[300px] pt-3"
                >
                  <div className="border border-[var(--hairline)] bg-[var(--bg)] py-2">
                    {solutionItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-start gap-4 border-b border-[var(--hairline)] px-5 py-3.5 last:border-b-0 hover:bg-[var(--bg-elevated)]"
                      >
                        <span className="font-mono-tech mt-0.5 text-[10px] tracking-[0.12em] text-[var(--accent)]">
                          {item.num}
                        </span>
                        <span className="flex flex-col">
                          <span className="text-[13px] font-medium text-[var(--fg)]">
                            {item.title}
                          </span>
                          {item.sub && (
                            <span className="mt-0.5 text-[11px] text-[var(--fg-muted)]">
                              {item.sub}
                            </span>
                          )}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={aboutHref}
            className={`text-[13px] tracking-[0.02em] transition-colors ${
              isAboutActive
                ? "border-b border-[var(--accent)] pb-0.5 text-[var(--fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {t.nav.about}
          </Link>

          <Link
            href={contactHref}
            className={`text-[13px] tracking-[0.02em] transition-colors ${
              isContactActive
                ? "border-b border-[var(--accent)] pb-0.5 text-[var(--fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            {t.nav.contact}
          </Link>

          <div className="flex items-center gap-1.5 pl-2 font-mono-tech text-[11px] tracking-[0.1em]">
            {locales.map((l, idx) => (
              <React.Fragment key={l.code}>
                <Link
                  href={switchLocalePath(pathname, l.code)}
                  className={`transition-colors ${
                    locale === l.code
                      ? "border-b border-[var(--accent)] pb-0.5 text-[var(--fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {l.label}
                </Link>
                {idx < locales.length - 1 && (
                  <span className="text-[var(--fg-subtle)]">/</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="inline-flex h-8 w-8 items-center justify-center text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
          >
            {theme === "dark" ? (
              <Sun className="h-[15px] w-[15px] stroke-[1.5]" />
            ) : (
              <Moon className="h-[15px] w-[15px] stroke-[1.5]" />
            )}
          </button>

          <Link
            href={contactHref}
            className="inline-flex h-9 items-center justify-center bg-[var(--btn-bg)] px-5 text-[12px] font-medium tracking-[0.04em] text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            {t.nav.demoCta}
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="inline-flex h-9 w-9 items-center justify-center text-[var(--fg-muted)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 stroke-[1.5]" />
            ) : (
              <Moon className="h-4 w-4 stroke-[1.5]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center text-[var(--fg)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* 1px ochre camera timeline scroll progress */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
        className="pointer-events-none h-[1px] w-full bg-[var(--accent)]"
      />

      {/* Mobile full-width drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: LEICA_EASE }}
            className="overflow-hidden border-t border-[var(--hairline)] bg-[var(--bg)] md:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              <Link
                href={homeHref}
                className="border-b border-[var(--hairline)] py-3.5 text-[15px] text-[var(--fg)]"
              >
                {t.nav.home}
              </Link>
              <div className="border-b border-[var(--hairline)] py-3.5">
                <Link
                  href={solutionsRoot}
                  className="block text-[15px] text-[var(--fg)]"
                >
                  {t.nav.solutions}
                </Link>
                <div className="mt-3 flex flex-col gap-2.5 pl-4">
                  <Link
                    href={localePath(locale, "/solutions/manufacture")}
                    className="text-[13px] text-[var(--fg-muted)]"
                  >
                    01 / {t.nav.manufacture}
                  </Link>
                  <Link
                    href={localePath(locale, "/solutions/retail")}
                    className="text-[13px] text-[var(--fg-muted)]"
                  >
                    02 / {t.nav.retail}
                  </Link>
                  <Link
                    href={localePath(locale, "/solutions/horeca")}
                    className="text-[13px] text-[var(--fg-muted)]"
                  >
                    03 / {t.nav.horeca}
                  </Link>
                </div>
              </div>
              <Link
                href={aboutHref}
                className="border-b border-[var(--hairline)] py-3.5 text-[15px] text-[var(--fg)]"
              >
                {t.nav.about}
              </Link>
              <Link
                href={contactHref}
                className="border-b border-[var(--hairline)] py-3.5 text-[15px] text-[var(--fg)]"
              >
                {t.nav.contact}
              </Link>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3 font-mono-tech text-[12px] tracking-[0.1em]">
                  {locales.map((l) => (
                    <Link
                      key={l.code}
                      href={switchLocalePath(pathname, l.code)}
                      className={
                        locale === l.code
                          ? "border-b border-[var(--accent)] pb-0.5 text-[var(--fg)]"
                          : "text-[var(--fg-muted)]"
                      }
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
                <Link
                  href={contactHref}
                  className="bg-[var(--btn-bg)] px-5 py-2.5 text-[12px] font-medium text-[var(--btn-fg)]"
                >
                  {t.nav.demoCta}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
