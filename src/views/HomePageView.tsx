"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import {
  CurtainImage,
  LEICA_EASE,
  MaskHeading,
  OpticalBracket,
} from "@/components/Motion";
import { StickyShutterDemo } from "@/components/StickyShutterDemo";
import { PartnerMarquee } from "@/components/PartnerMarquee";

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const t = SITE_CONTENT[locale];
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Hero Lens Pull & subtle text parallax
  const imgScale = useTransform(heroProgress, [0, 1], [1.06, 1.0]);
  const textY = useTransform(heroProgress, [0, 1], ["0%", "-14%"]);
  const bracketScale = useTransform(heroProgress, [0, 0.5], [1.04, 1.0]);

  return (
    <>
      {/* 1. Full-Bleed Architectural Hero */}
      <section
        ref={heroRef}
        className="relative h-[calc(100vh-64px)] min-h-[580px] max-h-[860px] w-full overflow-hidden bg-[#0C0C0B] lg:h-[calc(100vh-72px)]"
      >
        <motion.img
          src="/images/hero-factory.jpg"
          alt="Onvision industrial computer vision"
          style={{ scale: imgScale }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />

        {/* Subtle photographic vignette so text & white logo stay razor-sharp in BOTH themes */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />

        {/* Single Leica-grade optical bracket locking onto machinery line */}
        <motion.div
          style={{ scale: bracketScale }}
          className="pointer-events-none absolute inset-0"
        >
          <OpticalBracket
            label={t.home.hero.bracketLabel}
            className="left-[50%] top-[20%] h-[16%] w-[24%] sm:left-[46%] sm:top-[41%] sm:h-[21%] sm:w-[10.5%]"
            labelPosition="top-right"
            immediate
            delay={0.25}
          />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-14 lg:px-12 lg:pb-16"
        >
          <MaskHeading
            lines={t.home.hero.headlineLines}
            immediate
            className="max-w-3xl text-[clamp(3rem,6.6vw,5.75rem)] font-normal leading-[0.98] text-[#ECEAE4]"
          />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: LEICA_EASE }}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#ECEAE4]/80 lg:text-[16px]"
          >
            {t.home.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: LEICA_EASE }}
            className="mt-8 flex flex-wrap items-center gap-7"
          >
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex h-11 items-center bg-[#ECEAE4] px-6 text-[13px] font-medium tracking-[0.02em] text-[#0C0C0B] transition-colors hover:bg-white"
            >
              {t.home.hero.primaryCta}
            </Link>
            <a
              href="#demo"
              className="optical-link text-[13px] tracking-[0.02em] text-[#ECEAE4]"
            >
              <span>{t.home.hero.secondaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
            </a>
          </motion.div>

          {/* Subtle bottom scroll hairline cue */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ECEAE4]/65">
              {t.shared.scroll}
            </span>
            <span className="h-9 w-[1px] bg-[#ECEAE4]/45" />
          </div>
        </motion.div>
      </section>

      {/* 2. 01 / ABOUT Thesis Statement Band */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {t.home.about.index}
            </p>
          </div>
          <div className="lg:col-span-9">
            <MaskHeading
              as="h2"
              lines={[t.home.about.heading]}
              className="max-w-3xl text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.12] text-[var(--fg)]"
            />
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">
              {t.home.about.body}
            </p>

            {/* 4 unboxed single-line hairline items */}
            <div className="mt-10 grid grid-cols-1 border-t border-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
              {t.home.about.bullets.map((bullet, idx) => (
                <div
                  key={bullet}
                  className="flex items-start gap-2.5 border-b border-[var(--hairline)] py-4 pr-4"
                >
                  <span className="font-mono-tech mt-0.5 text-[10px] text-[var(--fg-subtle)]">
                    0{idx + 1}
                  </span>
                  <span className="text-[13px] text-[var(--fg)]">{bullet}</span>
                </div>
              ))}
            </div>

            {/* 4 bare monumental metrics */}
            <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
              {t.home.about.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-editorial text-[clamp(2rem,3vw,2.6rem)] leading-none text-[var(--fg)]">
                    {m.value}
                  </p>
                  <p className="mt-2 text-[13px] font-medium text-[var(--fg)]">
                    {m.label}
                  </p>
                  {m.detail && (
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--fg-muted)]">
                      {m.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href={localePath(locale, "/about")}
                className="optical-link text-[13px] text-[var(--fg)]"
              >
                <span>{t.home.about.cta}</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Signature Sticky 3-Step Optical Shutter Demo (#demo) */}
      <StickyShutterDemo locale={locale} />

      {/* 4. Three Alternating Editorial Industry Rows */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="flex flex-col gap-24 lg:gap-32">
            {t.home.industries.map((item, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <div
                  key={item.href}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`lg:col-span-7 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link
                      href={localePath(locale, item.href)}
                      className="group block"
                    >
                      <CurtainImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="aspect-[16/9] w-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                        {item.index}
                      </span>
                      <span className="h-[1px] w-5 bg-[var(--accent)]" />
                    </div>
                    <MaskHeading
                      as="h2"
                      lines={[item.title]}
                      className="mt-4 text-[clamp(1.9rem,3.1vw,2.75rem)] font-normal leading-[1.1] text-[var(--fg)]"
                    />
                    <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[var(--fg-muted)]">
                      {item.subtitle}
                    </p>
                    <p className="mt-5 font-mono-tech text-[12px] text-[var(--fg)]">
                      {item.stats}
                    </p>
                    <div className="mt-7">
                      <Link
                        href={localePath(locale, item.href)}
                        className="optical-link text-[13px] text-[var(--fg)]"
                      >
                        <span>{item.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Trust & Proof Band (Flat Tonal Surface, Zero Boxes) */}
      <section className="border-t border-[var(--hairline)] bg-[var(--bg-elevated)]">
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-24">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            {t.home.trust.eyebrow}
          </p>

          <PartnerMarquee />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.home.trust.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="border-l border-[var(--hairline)] pl-5"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent)]">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 text-[15px] font-medium text-[var(--fg)]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Calm Final CTA Band */}
      <section className="border-t border-[var(--hairline)]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 text-center lg:px-12 lg:py-32">
          <MaskHeading
            as="h2"
            lines={[t.home.cta.heading]}
            className="text-[clamp(2.4rem,4.8vw,4rem)] font-normal leading-[1.05] text-[var(--fg)]"
          />

          <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex h-11 items-center bg-[var(--btn-bg)] px-7 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
            >
              {t.home.cta.button}
            </Link>
            <a
              href={`tel:${t.shared.phone.replace(/\s+/g, "")}`}
              className="font-mono-tech text-[13px] tracking-[0.04em] text-[var(--fg)] transition-opacity hover:opacity-70"
            >
              {t.shared.phone}
            </a>
          </div>

          <p className="mt-8 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
            {t.home.cta.guarantees}
          </p>
        </div>
      </section>
    </>
  );
}
