"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, MoveHorizontal } from "lucide-react";
import { Locale, localePath, SITE_CONTENT } from "@/data/content";
import { MaskHeading, OpticalBracket } from "./Motion";

interface BeforeAfterHeroProps {
  locale: Locale;
}

export function BeforeAfterHero({ locale }: BeforeAfterHeroProps) {
  const t = SITE_CONTENT[locale].manufacture.hero;
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Let clicks on links/buttons proceed normally
    if ((e.target as HTMLElement).closest("a, button")) return;
    setDragging(true);
    updateFromClientX(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <section
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-[78vh] min-h-[520px] max-h-[820px] w-full select-none overflow-hidden bg-[#0C0C0B] cursor-ew-resize touch-none"
      aria-label={t.dragHint}
    >
      {/* Left / Base RAW CCTV layer */}
      <img
        src="/images/manufacture-conveyor.jpg"
        alt={t.headline}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover saturate-[0.3] contrast-[0.9] brightness-[0.58]"
      />

      {/* Right ONVISION AI layer clipped to right side of split */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0% 0% 0% ${split}%)` }}
      >
        <img
          src="/images/manufacture-conveyor.jpg"
          alt=""
          draggable={false}
          className="h-full w-full object-cover contrast-[1.06] brightness-[0.82]"
        />
        <OpticalBracket
          label={t.ppeTag}
          className="left-[58%] top-[34%] h-[22%] w-[10%]"
          labelPosition="top-right"
          immediate
        />
        <OpticalBracket
          label={t.defectTag}
          accent
          className="left-[68%] top-[53%] h-[18%] w-[13%]"
          labelPosition="bottom-left"
          immediate
        />
      </div>

      {/* Subtle dark vignette for crisp legible white hero text in BOTH themes */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35" />

      {/* Top Labels */}
      <div className="pointer-events-none absolute left-6 top-6 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ECEAE4]/80 lg:left-12">
        {t.rawLabel}
      </div>
      <div
        className="pointer-events-none absolute top-6 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ECEAE4]"
        style={{ left: `calc(${Math.min(split + 1.5, 80)}%)` }}
      >
        {t.aiLabel}
      </div>

      {/* Razor-thin 1px vertical split line */}
      <div
        className="pointer-events-none absolute bottom-0 top-0 z-10 w-[1px] bg-[#ECEAE4]"
        style={{ left: `${split}%` }}
      >
        <div
          role="slider"
          aria-valuenow={Math.round(split)}
          aria-valuemin={12}
          aria-valuemax={88}
          aria-label={t.dragHint}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setSplit((s) => Math.max(12, s - 4));
            if (e.key === "ArrowRight") setSplit((s) => Math.min(88, s + 4));
          }}
          className="pointer-events-auto absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#ECEAE4] bg-[#0C0C0B]/85 text-[#ECEAE4]"
        >
          <MoveHorizontal className="h-4 w-4 stroke-[1.5]" />
        </div>
      </div>

      {/* Hero text pinned bottom-left over dark vignette */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-14 lg:px-12 lg:pb-16">
        <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.14em] text-[#ECEAE4]/75">
          {t.index}
        </p>
        <MaskHeading
          lines={[t.headline]}
          immediate
          className="max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1.03] text-[#ECEAE4]"
        />
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#ECEAE4]/80">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex h-11 items-center bg-[#ECEAE4] px-6 text-[13px] font-medium text-[#0C0C0B] transition-colors hover:bg-white"
          >
            {t.primaryCta}
          </Link>
          <a
            href="#capabilities"
            className="inline-flex items-center gap-2 border-b border-[#ECEAE4]/70 pb-1 text-[13px] text-[#ECEAE4] transition-opacity hover:opacity-75"
          >
            <span>{t.secondaryCta}</span>
            <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" />
          </a>
        </div>
      </div>
    </section>
  );
}
