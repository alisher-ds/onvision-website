"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import { MaskHeading, OpticalBracket } from "@/components/Motion";

interface RetailPageViewProps {
  locale: Locale;
}

export function RetailPageView({ locale }: RetailPageViewProps) {
  const t = SITE_CONTENT[locale];

  return (
    <>
      <section className="relative h-[74vh] min-h-[500px] max-h-[780px] w-full overflow-hidden bg-[#0C0C0B]">
        <img
          src="/images/retail-atrium.jpg"
          alt={t.retail.hero.headline}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

        <OpticalBracket
          label={t.retail.hero.queueTag}
          accent
          className="left-[41%] top-[53%] h-[19%] w-[11%]"
          labelPosition="top-left"
          immediate
          delay={0.2}
        />
        <OpticalBracket
          label={t.retail.hero.zoneTag}
          className="left-[58%] top-[46%] h-[18%] w-[11%]"
          labelPosition="top-right"
          immediate
          delay={0.32}
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-14 lg:px-12 lg:pb-16">
          <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.14em] text-[#ECEAE4]/75">
            {t.retail.hero.index}
          </p>
          <MaskHeading
            lines={[t.retail.hero.headline]}
            immediate
            className="max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1.03] text-[#ECEAE4]"
          />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#ECEAE4]/80">
            {t.retail.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex h-11 items-center bg-[#ECEAE4] px-6 text-[13px] font-medium text-[#0C0C0B] transition-colors hover:bg-white"
            >
              {t.retail.hero.primaryCta}
            </Link>
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2 border-b border-[#ECEAE4]/70 pb-1 text-[13px] text-[#ECEAE4] transition-opacity hover:opacity-75"
            >
              <span>{t.retail.hero.secondaryCta}</span>
              <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </section>

      {/* 2 Monumental Impact Metrics */}
      <section className="border-b border-[var(--hairline)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[var(--hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {t.retail.metrics.map((m) => (
            <div key={m.label} className="px-6 py-12 lg:px-12 lg:py-16">
              <p className="font-editorial text-[clamp(2.6rem,4.4vw,3.8rem)] leading-none text-[var(--fg)]">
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

      {/* 01–06 Key Capabilities */}
      <section
        id="capabilities"
        className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28"
      >
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
          {t.retail.capabilitiesIndex}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-x-12 border-t border-[var(--hairline)] md:grid-cols-2">
          {t.retail.capabilities.map((cap) => (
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
          <MaskHeading
            as="h2"
            lines={[t.retail.cta.heading]}
            className="text-[clamp(1.8rem,3vw,2.5rem)] font-normal text-[var(--fg)]"
          />
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex h-11 shrink-0 items-center gap-2 bg-[var(--btn-bg)] px-6 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            <span>{t.retail.cta.button}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </Link>
        </div>
      </section>
    </>
  );
}
