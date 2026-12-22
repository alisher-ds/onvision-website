"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import { CurtainImage, MaskHeading } from "@/components/Motion";

interface SolutionsOverviewViewProps {
  locale: Locale;
}

export function SolutionsOverviewView({ locale }: SolutionsOverviewViewProps) {
  const t = SITE_CONTENT[locale];

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-16 lg:px-12 lg:pb-24 lg:pt-24">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-5 bg-[var(--accent)]" />
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            {t.solutions.eyebrow}
          </p>
        </div>

        <MaskHeading
          lines={t.solutions.headlineLines}
          immediate
          className="mt-5 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.03] text-[var(--fg)]"
        />
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--fg-muted)]">
          {t.solutions.subtitle}
        </p>

        {/* 3 Giant Edge-to-Edge Photographic Index Plates */}
        <div className="mt-14 flex flex-col gap-6 lg:mt-16 lg:gap-8">
          {t.solutions.plates.map((plate, i) => (
            <Link
              key={plate.href}
              href={localePath(locale, plate.href)}
              className="group relative block w-full overflow-hidden bg-[#0C0C0B]"
            >
              <CurtainImage
                src={plate.image}
                alt={plate.imageAlt}
                priority={i === 0}
                className="aspect-[16/9] w-full sm:aspect-[21/8] lg:aspect-[24/7]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15" />
                <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:flex-row sm:items-end sm:justify-between lg:p-10">
                  <div>
                    <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.7rem)] font-normal leading-tight text-[#ECEAE4]">
                      {plate.num} / {plate.title}
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#ECEAE4]/80">
                      {plate.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex shrink-0 items-center gap-2 border-b border-[#ECEAE4]/80 pb-1 text-[13px] text-[#ECEAE4] sm:mt-0">
                    <span>{t.solutions.openLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </CurtainImage>
            </Link>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-[var(--hairline)] pt-10 text-[14px]">
          <span className="text-[var(--fg-muted)]">{t.solutions.bottomPrompt}</span>
          <Link
            href={localePath(locale, "/contact")}
            className="optical-link text-[var(--fg)]"
          >
            <span>{t.solutions.bottomCta}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </Link>
        </div>
      </section>
    </>
  );
}
