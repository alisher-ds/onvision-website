"use client";

import React from "react";

interface PartnerLogo {
  name: string;
  src: string;
  heightClass: string;
  mode: "mono" | "layered";
}

const PARTNER_LOGOS: PartnerLogo[] = [
  {
    name: "IT Park Uzbekistan",
    src: "/logos/it-park.svg",
    heightClass: "h-8 lg:h-9",
    mode: "mono",
  },
  {
    name: "AloqaVentures",
    src: "/logos/aloqaventures.svg",
    heightClass: "h-6 lg:h-7",
    mode: "mono",
  },
  {
    name: "Startup Garage",
    src: "/logos/startup-garage-white.svg",
    heightClass: "h-6 lg:h-7",
    mode: "mono",
  },
  {
    name: "Aloqabank",
    src: "/logos/aloqabank.png",
    heightClass: "h-6 lg:h-7",
    mode: "mono",
  },
  {
    name: "AKFA Holding",
    src: "/logos/akfa.svg",
    heightClass: "h-7 lg:h-8",
    mode: "layered",
  },
  {
    name: "Crafers",
    src: "/logos/crafers.svg",
    heightClass: "h-6 lg:h-7",
    mode: "mono",
  },
  {
    name: "Nmedov",
    src: "/logos/nmedov.svg",
    heightClass: "h-7 lg:h-8",
    mode: "mono",
  },
  {
    name: "Millat Umidi University",
    src: "/logos/millat-umidi.png",
    heightClass: "h-9 lg:h-10",
    mode: "mono",
  },
];

export function PartnerMarquee() {
  return (
    <div
      className="marquee-viewport marquee-mask relative mt-10 w-full overflow-hidden border-b border-[var(--hairline)] pb-11"
      aria-label="Partners and clients"
    >
      <div className="marquee-track">
        {[0, 1].map((pass) => (
          <div
            key={pass}
            aria-hidden={pass === 1}
            className="flex shrink-0 items-center gap-16 pr-16 lg:gap-24 lg:pr-24"
          >
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={`${pass}-${logo.name}`}
                className="flex shrink-0 items-center justify-center opacity-70 transition-opacity duration-300 hover:opacity-100"
                title={logo.name}
              >
                <img
                  src={logo.src}
                  alt={pass === 0 ? logo.name : ""}
                  loading="lazy"
                  draggable={false}
                  className={`${logo.heightClass} w-auto max-w-[175px] select-none object-contain ${
                    logo.mode === "layered"
                      ? "partner-logo-layered"
                      : "partner-logo-mono"
                  }`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
