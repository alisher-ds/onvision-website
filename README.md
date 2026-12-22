# Onvision Website (Next.js 15 + Tailwind CSS v4)

Static-export corporate website for **Onvision** (`onvision.uz`) with 3 locales (`uz`, `en`, `ru`), dark/light optical-editorial theme, interactive CV demo videos, and full responsive layout.

## Tech Stack
- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion + native IntersectionObserver
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Static Build

```bash
npm run build
```

This generates the static site inside `out/` (21 localized routes across `/`, `/en`, `/ru`, plus `sitemap.xml`, `robots.txt`, and `404.html`), ready to deploy on Nginx, Cloudflare Pages, Vercel, or any static host.

## Live Preview
- [https://onvision-demo.pages.dev](https://onvision-demo.pages.dev)
