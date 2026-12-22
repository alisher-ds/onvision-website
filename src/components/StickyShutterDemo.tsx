"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Locale, localePath } from "@/data/content";

interface StickyShutterDemoProps {
  locale: Locale;
}

interface VideoScene {
  key: "manufacture" | "retail" | "horeca";
  num: string;
  src: string;
  href: string;
  tab: Record<Locale, string>;
  summary: Record<Locale, string>;
  cta: Record<Locale, string>;
}

const VIDEO_SCENES: VideoScene[] = [
  {
    key: "manufacture",
    num: "01",
    src: "/videos/manufacture-demo.mp4",
    href: "/solutions/manufacture",
    tab: { uz: "Ishlab chiqarish", en: "Manufacture", ru: "Производство" },
    summary: {
      uz: "Real-vaqt SIZ (kaska) va xavfsizlik nazorati · YOLOv8s",
      en: "Real-time PPE helmet & workforce safety tracking · YOLOv8s",
      ru: "Контроль СИЗ (касок) и безопасности в реальном времени · YOLOv8s",
    },
    cta: {
      uz: "Ishlab chiqarish",
      en: "Explore manufacture",
      ru: "О производстве",
    },
  },
  {
    key: "retail",
    num: "02",
    src: "/videos/retail-demo.mp4",
    href: "/solutions/retail",
    tab: { uz: "Retail", en: "Retail", ru: "Ритейл" },
    summary: {
      uz: "Mijozlar oqimi, virtual chiziqdan o'tish sanog'i va pik yuklama",
      en: "Live footfall counting, tripwire crossings & peak-zone tracking",
      ru: "Подсчет потока, пересечений линии и пиковой нагрузки в зале",
    },
    cta: {
      uz: "Retail bo'limi",
      en: "Explore retail",
      ru: "О ритейле",
    },
  },
  {
    key: "horeca",
    num: "03",
    src: "/videos/horeca-demo.mp4",
    href: "/solutions/horeca",
    tab: { uz: "HoReCa", en: "HoReCa", ru: "HoReCa" },
    summary: {
      uz: "Oshxona xodimlari faolligi, ish stansiyalari va servis tezligi",
      en: "Active kitchen staff tracking, station items & service cadence",
      ru: "Контроль активности персонала, станций и скорости сервиса",
    },
    cta: {
      uz: "HoReCa bo'limi",
      en: "Explore HoReCa",
      ru: "О HoReCa",
    },
  },
];

const COPY: Record<
  Locale,
  {
    index: string;
    heading: string;
    play: string;
    pause: string;
  }
> = {
  uz: {
    index: "02 / JONLI AI VIDEO TAHLIL",
    heading: "Haqiqiy kamerada real-vaqt ko'rish.",
    play: "Davom ettirish",
    pause: "Pauza",
  },
  en: {
    index: "02 / LIVE AI VIDEO FEED",
    heading: "Real-time vision on real footage.",
    play: "Play",
    pause: "Pause",
  },
  ru: {
    index: "02 / ЖИВАЯ AI ВИДЕОАНАЛИТИКА",
    heading: "Реальное зрение на живом видео.",
    play: "Воспроизвести",
    pause: "Пауза",
  },
};

export function StickyShutterDemo({ locale }: StickyShutterDemoProps) {
  const ui = COPY[locale];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const scene = VIDEO_SCENES[sceneIdx];

  // Keep all 3 videos preloaded and mounted; switch instantly with zero poster flash
  useEffect(() => {
    videoRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === sceneIdx) {
        if (!paused) {
          el.play().catch(() => {});
        }
      } else {
        el.pause();
      }
    });
  }, [sceneIdx, paused]);

  const handleSelectScene = (idx: number) => {
    setSceneIdx(idx);
    setPaused(false);
    const target = videoRefs.current[idx];
    if (target) {
      target.play().catch(() => {});
    }
  };

  const togglePlayback = () => {
    const el = videoRefs.current[sceneIdx];
    if (!el) return;
    if (paused || el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <section id="demo" className="border-t border-[var(--hairline)]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        {/* Clean single-row header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {ui.index}
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(1.9rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-[var(--fg)]">
              {ui.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {VIDEO_SCENES.map((s, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`pb-1.5 text-left transition-colors ${
                    active
                      ? "border-b border-[var(--accent)] text-[var(--fg)]"
                      : "border-b border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <span className="font-mono-tech mr-2 text-[10px] tracking-[0.12em] text-[var(--fg-subtle)]">
                    {s.num}
                  </span>
                  <span className="text-[13px] font-medium">
                    {s.tab[locale]}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={paused ? ui.play : ui.pause}
              className="inline-flex items-center gap-1.5 border border-[var(--hairline)] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--fg-muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
            >
              {paused ? (
                <Play className="h-3 w-3 stroke-[1.5]" />
              ) : (
                <Pause className="h-3 w-3 stroke-[1.5]" />
              )}
              <span>{paused ? ui.play : ui.pause}</span>
            </button>
          </div>
        </div>

        {/* Full-width 0px 16:9 Live YOLOv8s Video Frame — all 3 preloaded for 0ms switching */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-[#0C0C0B]">
          {VIDEO_SCENES.map((item, idx) => {
            const active = idx === sceneIdx;
            return (
              <video
                key={item.key}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={item.src}
                autoPlay={idx === 0}
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
                  active
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                }`}
              />
            );
          })}
        </div>

        {/* Quiet single hairline caption + direct industry link */}
        <div className="mt-5 flex flex-col justify-between gap-4 border-b border-[var(--hairline)] pb-5 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[12px] tracking-[0.04em] text-[var(--fg-muted)]">
            {scene.summary[locale]}
          </p>
          <Link
            href={localePath(locale, scene.href)}
            className="optical-link shrink-0 text-[13px] text-[var(--fg)]"
          >
            <span>{scene.cta[locale]}</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
