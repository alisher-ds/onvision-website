"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import { BeforeAfterHero } from "@/components/BeforeAfterHero";
import { MaskHeading } from "@/components/Motion";

interface ManufacturePageViewProps {
  locale: Locale;
}

export function ManufacturePageView({ locale }: ManufacturePageViewProps) {
  const t = SITE_CONTENT[locale];

  return (
    <>
      <BeforeAfterHero locale={locale} />

      {/* 3 Monumental Operational Results */}
      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[var(--hairline)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.manufacture.metrics.map((m) => (
            <div key={m.label} className="px-6 py-12 lg:px-12 lg:py-16">
              <p className="font-editorial text-[clamp(2.3rem,3.8vw,3.4rem)] leading-none text-[var(--fg)]">
                {m.value}
              </p>
              <p className="mt-3 text-[14px] font-medium text-[var(--fg)]">
                {m.label}
              </p>
              {m.detail && (
                <p className="mt-1 text-[13px] text-[var(--fg-muted)]">
                  {m.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 01–08 Capabilities Index */}
      <section
        id="capabilities"
        className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          {t.manufacture.capabilitiesIndex}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-x-12 border-t border-[var(--hairline)] md:grid-cols-2">
          {t.manufacture.capabilities.map((cap) => (
            <div
              key={cap.num}
              className="grid grid-cols-1 gap-1 border-b border-[var(--hairline)] py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
            >
              <span className="font-mono-tech text-[11px] text-[var(--fg-subtle)] sm:col-span-1">
                {cap.num}
              </span>
              <h3 className="text-[14px] font-medium text-[var(--fg)] sm:col-span-5">
                {cap.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[var(--fg-muted)] sm:col-span-6">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center lg:px-12 lg:py-20">
          <div>
            <MaskHeading
              as="h2"
              lines={[t.manufacture.cta.heading]}
              className="text-[clamp(1.8rem,3vw,2.5rem)] font-normal text-[var(--fg)]"
            />
            <p className="mt-2 text-[14px] text-[var(--fg-muted)]">
              {t.manufacture.cta.subtitle}
            </p>
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex h-11 shrink-0 items-center gap-2 bg-[var(--btn-bg)] px-6 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            <span>{t.manufacture.cta.button}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </Link>
        </div>
      </section>
    </>
  );
}
