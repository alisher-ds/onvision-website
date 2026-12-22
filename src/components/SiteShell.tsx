import React from "react";
import { Locale } from "@/data/content";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface SiteShellProps {
  locale: Locale;
  children: React.ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--fg)]">
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
