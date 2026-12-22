"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import { MaskHeading } from "@/components/Motion";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const t = SITE_CONTENT[locale];

  return (
    <>
      {/* Full-bleed Studio Hero */}
      <section className="relative h-[68vh] min-h-[460px] max-h-[680px] w-full overflow-hidden bg-[#0C0C0B]">
        <img
          src="/images/about-studio.jpg"
          alt={t.about.hero.headlineLines.join(" ")}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-14 lg:px-12 lg:pb-16">
          <MaskHeading
            lines={t.about.hero.headlineLines}
            immediate
            className="max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.03] text-[#ECEAE4]"
          />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#ECEAE4]/80">
            {t.about.hero.subtitle}
          </p>
        </div>
      </section>

      {/* 01 / MISSION */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              {t.about.mission.index}
            </p>
          </div>
          <div className="lg:col-span-9">
            <MaskHeading
              as="h2"
              lines={[t.about.mission.statement]}
              className="max-w-3xl text-[clamp(1.8rem,3vw,2.6rem)] font-normal leading-[1.16] text-[var(--fg)]"
            />
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">
              {t.about.mission.body}
            </p>
            <p className="mt-3 font-mono-tech text-[12px] text-[var(--accent)]">
              {t.about.mission.goal}
            </p>

            <div className="mt-12 grid grid-cols-2 border-t border-[var(--hairline)] lg:grid-cols-4">
              {t.about.mission.metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={`border-b border-[var(--hairline)] py-7 pr-6 ${
                    i % 2 === 1 ? "border-l pl-6 lg:pl-6" : ""
                  } ${i >= 2 ? "lg:border-l lg:pl-6" : ""}`}
                >
                  <p className="font-editorial text-[clamp(1.9rem,3vw,2.5rem)] leading-none text-[var(--fg)]">
                    {m.value}
                  </p>
                  <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PRINCIPLES */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {t.about.principles.index}
              </p>
            </div>
            <div className="border-t border-[var(--hairline)] lg:col-span-9">
              {t.about.principles.items.map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--hairline)] py-5 md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="font-mono-tech text-[11px] text-[var(--fg-subtle)] md:col-span-1">
                    {item.num}
                  </span>
                  <h3 className="text-[15px] font-medium text-[var(--fg)] md:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[var(--fg-muted)] md:col-span-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / TEAM (Clean disciplines overview without individual personal names) */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                {t.about.leadership.index}
              </p>
            </div>
            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 gap-x-10 border-t border-[var(--hairline)] sm:grid-cols-2">
                {t.about.leadership.disciplines.map((d, idx) => (
                  <div
                    key={d.title}
                    className="border-b border-[var(--hairline)] py-7"
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-editorial mt-2 text-[1.45rem] font-normal text-[var(--fg)]">
                      {d.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-[var(--fg-muted)]">
                      {d.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center lg:px-12 lg:py-20">
          <MaskHeading
            as="h2"
            lines={[t.about.cta.heading]}
            className="text-[clamp(1.8rem,3vw,2.5rem)] font-normal text-[var(--fg)]"
          />
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex h-11 items-center gap-2 bg-[var(--btn-bg)] px-6 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
            >
              <span>{t.about.cta.button}</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
            </Link>
            <a
              href={`tel:${t.shared.phone.replace(/\s+/g, "")}`}
              className="optical-link font-mono-tech text-[13px] text-[var(--fg)]"
            >
              {t.shared.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
