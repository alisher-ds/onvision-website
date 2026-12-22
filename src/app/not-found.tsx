import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell locale="uz">
      <section className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col justify-center px-6 py-24 lg:px-12">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
          404 / NOT FOUND
        </p>
        <h1 className="font-editorial mt-4 text-[clamp(2.5rem,5vw,4.2rem)] font-normal leading-tight text-[var(--fg)]">
          Sahifa topilmadi.
        </h1>
        <p className="mt-3 max-w-md text-[15px] text-[var(--fg-muted)]">
          So&apos;ralgan manzil mavjud emas yoki ko&apos;chirilgan.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex h-11 items-center bg-[var(--btn-bg)] px-6 text-[13px] font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
          >
            Bosh sahifaga qaytish
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
