"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const LEICA_EASE = [0.22, 1, 0.36, 1] as const;

function useReliableReveal(immediate: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    if (immediate || revealed) return;
    const el = ref.current;
    if (!el) return;

    const checkAlreadyPassed = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.02) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkAlreadyPassed()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", checkAlreadyPassed, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkAlreadyPassed);
    };
  }, [immediate, revealed]);

  return { ref, revealed };
}

interface MaskHeadingProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  immediate?: boolean;
  delayOffset?: number;
}

export function MaskHeading({
  lines,
  className = "",
  as = "h1",
  immediate = false,
  delayOffset = 0,
}: MaskHeadingProps) {
  const Tag = as;
  const { ref, revealed } = useReliableReveal(immediate);

  return (
    <div ref={ref}>
      <Tag className={`font-editorial ${className}`}>
        {lines.map((line, i) => (
          <span
            key={`${line}-${i}`}
            className="block overflow-hidden pb-[0.18em] -mb-[0.12em]"
          >
            <motion.span
              className="block will-change-transform"
              initial={immediate ? { y: "100%", opacity: 0.01 } : false}
              animate={{
                y: revealed ? "0%" : "100%",
                opacity: revealed ? 1 : 0.01,
              }}
              transition={{
                duration: 0.72,
                delay: revealed ? delayOffset + i * 0.07 : 0,
                ease: LEICA_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
  priority?: boolean;
}

export function CurtainImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  children,
  priority = false,
}: CurtainImageProps) {
  const { ref, revealed } = useReliableReveal(priority);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-[var(--bg-elevated)] ${className}`}
      initial={priority ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : false}
      animate={{
        clipPath: revealed ? "inset(0% 0% 0% 0%)" : "inset(6% 0% 0% 0%)",
        opacity: revealed ? 1 : 0.9,
      }}
      transition={{ duration: 0.8, ease: LEICA_EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        initial={priority ? { scale: 1 } : false}
        animate={{ scale: revealed ? 1 : 1.05 }}
        transition={{ duration: 1.05, ease: LEICA_EASE }}
      />
      {children}
    </motion.div>
  );
}

interface OpticalBracketProps {
  label?: string;
  accent?: boolean;
  className?: string;
  labelPosition?: "top-right" | "bottom-left" | "top-left" | "bottom-right";
  immediate?: boolean;
  delay?: number;
}

export function OpticalBracket({
  label,
  accent = false,
  className = "",
  labelPosition = "top-right",
  immediate = false,
  delay = 0.2,
}: OpticalBracketProps) {
  const { ref, revealed } = useReliableReveal(immediate);
  const strokeColor = accent ? "#D99B00" : "#ECEAE4";
  const labelPosClass = {
    "top-right": "left-full -top-5 ml-2 whitespace-nowrap",
    "top-left": "right-full -top-5 mr-2 whitespace-nowrap",
    "bottom-left": "left-0 top-full mt-2 whitespace-nowrap",
    "bottom-right": "right-0 top-full mt-2 whitespace-nowrap",
  }[labelPosition];

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-none absolute ${className}`}
      initial={immediate ? { opacity: 0, scale: 1.08 } : false}
      animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 1.08 }}
      transition={{ duration: 0.65, delay, ease: LEICA_EASE }}
    >
      <div className="relative h-full w-full">
        <span
          className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t"
          style={{ borderColor: strokeColor }}
        />
        <span
          className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t"
          style={{ borderColor: strokeColor }}
        />
        <span
          className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l"
          style={{ borderColor: strokeColor }}
        />
        <span
          className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r"
          style={{ borderColor: strokeColor }}
        />

        {label && (
          <span
            className={`font-mono-tech absolute text-[10px] uppercase tracking-[0.14em] ${labelPosClass}`}
            style={{
              color: accent ? "#F4BA1A" : "#ECEAE4",
              textShadow: "0 1px 6px rgba(0,0,0,0.85)",
            }}
          >
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}
