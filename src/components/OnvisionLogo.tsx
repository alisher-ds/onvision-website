import React from "react";

interface OnvisionLogoProps {
  className?: string;
}

/**
 * Exact inline SVG reconstruction of the official Onvision logo:
 * - Yellow 6-blade hexagonal camera-aperture "O"
 * - Bold geometric yellow "N"
 * - Crisp uppercase "VISION" in currentColor (white in dark mode, carbon in light mode)
 * - Two thin yellow horizontal rules above and below "VISION"
 */
export function OnvisionLogo({ className = "h-7 w-auto" }: OnvisionLogoProps) {
  return (
    <svg
      viewBox="0 0 264 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Onvision"
    >
      {/* Aperture O */}
      <g>
        <circle
          cx="24"
          cy="24"
          r="21"
          stroke="var(--accent-logo)"
          strokeWidth="3.2"
        />
        <circle
          cx="24"
          cy="24"
          r="17.5"
          stroke="var(--accent-logo)"
          strokeWidth="1"
          opacity="0.85"
        />
        {/* 6 shutter blades forming crisp hexagonal aperture */}
        <path
          d="M24 7.2L34.2 13.6L21.5 14.5Z"
          fill="var(--accent-logo)"
        />
        <path
          d="M38.5 15.6L39.1 27.6L33.2 17.1Z"
          fill="var(--accent-logo)"
        />
        <path
          d="M38.5 32.4L28.6 39.2L33.6 28.2Z"
          fill="var(--accent-logo)"
        />
        <path
          d="M24 40.8L13.8 34.4L26.5 33.5Z"
          fill="var(--accent-logo)"
        />
        <path
          d="M9.5 32.4L8.9 20.4L14.8 30.9Z"
          fill="var(--accent-logo)"
        />
        <path
          d="M9.5 15.6L19.4 8.8L14.4 19.8Z"
          fill="var(--accent-logo)"
        />
      </g>

      {/* Bold geometric yellow N */}
      <path
        d="M52.5 5.5H65.5L84.2 31.8V5.5H92.8V42.5H81.6L61.2 14.2V42.5H52.5V5.5Z"
        fill="var(--accent-logo)"
      />

      {/* Top and bottom thin yellow bars framing VISION */}
      <rect x="103" y="5.5" width="159" height="2.6" fill="var(--accent-logo)" />
      <rect x="103" y="39.9" width="159" height="2.6" fill="var(--accent-logo)" />

      {/* VISION wordmark bound to currentColor for seamless dark/light switching */}
      <text
        x="182.5"
        y="33.8"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
        fontSize="27.5"
        fontWeight="600"
        letterSpacing="0.09em"
      >
        VISION
      </text>
    </svg>
  );
}
