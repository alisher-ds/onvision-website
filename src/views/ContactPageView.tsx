"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Lock, MapPin } from "lucide-react";
import { Locale, SITE_CONTENT } from "@/data/content";
import { MaskHeading } from "@/components/Motion";

interface ContactPageViewProps {
  locale: Locale;
}

export function ContactPageView({ locale }: ContactPageViewProps) {
  const t = SITE_CONTENT[locale];
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              {t.contact.index}
            </p>
            <MaskHeading
              lines={t.contact.headlineLines}
              immediate
              className="mt-5 text-[clamp(2.5rem,4.8vw,4.1rem)] font-normal leading-[1.03] text-[var(--fg)]"
            />
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--fg-muted)]">
              {t.contact.subtitle}
            </p>

            <div className="mt-12 border-t border-[var(--hairline)]">
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  {t.contact.labels.phone}
                </span>
                <a
                  href={`tel:${t.shared.phone.replace(/\s+/g, "")}`}
                  className="text-[14px] text-[var(--fg)] transition-opacity hover:opacity-75"
                >
                  {t.shared.phone}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  {t.contact.labels.email}
                </span>
                <a
                  href={`mailto:${t.shared.email}`}
                  className="text-[14px] text-[var(--fg)] transition-opacity hover:opacity-75"
                >
                  {t.shared.email}
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  {t.contact.labels.office}
                </span>
                <span className="text-right text-[14px] text-[var(--fg)]">
                  {t.shared.address}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  {t.contact.labels.website}
                </span>
                <a
                  href={t.shared.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] text-[var(--fg)] transition-opacity hover:opacity-75"
                >
                  www.onvision.uz
                </a>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] py-4">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                  {t.contact.labels.hours}
                </span>
                <span className="text-right text-[13px] text-[var(--fg)]">
                  {t.shared.hoursMonFri} · {t.shared.hoursSat} · {t.shared.hoursSun}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Underline-Only Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            {submitted ? (
              <div className="border-t border-b border-[var(--hairline)] py-14">
                <div className="flex h-10 w-10 items-center justify-center border border-[var(--accent)] text-[var(--accent)]">
                  <Check className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h2 className="font-editorial mt-6 text-[2rem] text-[var(--fg)]">
                  {t.contact.form.successTitle}
                </h2>
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[var(--fg-muted)]">
                  {t.contact.form.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      message: "",
                    });
                  }}
                  className="optical-link mt-8 text-[13px] text-[var(--fg)]"
                >
                  {t.contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div className="flex flex-col">
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
                  >
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    placeholder={t.contact.form.namePlaceholder}
                    className="mt-2 border-0 border-b border-[var(--hairline-strong)] bg-transparent pb-3 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
                  >
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    placeholder={t.contact.form.emailPlaceholder}
                    className="mt-2 border-0 border-b border-[var(--hairline-strong)] bg-transparent pb-3 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="contact-phone"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
                  >
                    {t.contact.form.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, phone: e.target.value }))
                    }
                    placeholder={t.contact.form.phonePlaceholder}
                    className="mt-2 border-0 border-b border-[var(--hairline-strong)] bg-transparent pb-3 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="contact-company"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
                  >
                    {t.contact.form.companyLabel}
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={formState.company}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, company: e.target.value }))
                    }
                    placeholder={t.contact.form.companyPlaceholder}
                    className="mt-2 border-0 border-b border-[var(--hairline-strong)] bg-transparent pb-3 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)]"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder={t.contact.form.messagePlaceholder}
                    className="mt-2 resize-y border-0 border-b border-[var(--hairline-strong)] bg-transparent pb-3 text-[15px] text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2.5 bg-[var(--btn-bg)] px-7 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
                  >
                    <span>{t.contact.form.submit}</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                  </button>
                  <p className="mt-4 flex items-center gap-2 font-mono-tech text-[11px] text-[var(--fg-muted)]">
                    <Lock className="h-3 w-3 stroke-[1.5]" />
                    <span>{t.contact.form.privacyNote}</span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Edge-to-Edge Monochrome Tashkent Map Strip */}
      <section className="relative h-[300px] w-full overflow-hidden border-t border-[var(--hairline)] bg-[var(--bg-elevated)] lg:h-[340px]">
        {/* Architectural street-grid fallback visible behind iframe */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="city-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--fg-muted)" strokeWidth="0.7" />
              <path d="M 0 40 L 80 40 M 40 0 L 40 80" fill="none" stroke="var(--fg-subtle)" strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#city-grid)" />
          <line x1="0" y1="68%" x2="100%" y2="34%" stroke="var(--fg-muted)" strokeWidth="1.4" />
          <line x1="18%" y1="0" x2="54%" y2="100%" stroke="var(--fg-muted)" strokeWidth="1.1" />
          <line x1="62%" y1="0" x2="88%" y2="100%" stroke="var(--fg-subtle)" strokeWidth="0.9" />
        </svg>

        <iframe
          title={t.contact.map.officeLabel}
          src="https://maps.google.com/maps?q=41.3259897,69.3208893&t=m&z=16&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="map-monochrome relative z-0 h-full w-full border-0"
        />

        {/* Quiet architectural overlay markers */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-6 lg:px-12">
          <span className="hidden bg-[var(--bg)]/90 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--fg-muted)] backdrop-blur-sm sm:inline-block">
            {t.shared.coordinates}
          </span>

          <a
            href={t.shared.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-3 border border-[var(--hairline-strong)] bg-[var(--bg)]/95 px-4 py-2.5 text-[12px] text-[var(--fg)] backdrop-blur-sm transition-colors hover:border-[var(--accent)]"
          >
            <MapPin className="h-4 w-4 stroke-[1.5] text-[var(--accent)]" />
            <span className="font-medium">{t.contact.map.officeLabel}</span>
            <span className="text-[var(--accent)]">
              {t.contact.map.directionsLabel} →
            </span>
          </a>

          <span className="hidden bg-[var(--bg)]/90 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--fg-muted)] backdrop-blur-sm sm:inline-block">
            {t.shared.addressShort}
          </span>
        </div>
      </section>
    </>
  );
}
