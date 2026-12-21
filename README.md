# RivoZen — Complete Next.js App Router Project

This folder (`nextjs-export/`) is a **complete, standalone Next.js 16 App Router project** matching your original repository (`https://github.com/rakib00-dev/rivozen-demo`), with every modernized component, animation, spacing fix, and optimized asset kept 100% consistent.

## Option A — Run Standalone

```bash
cd nextjs-export
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run start
```

## Option B — Copy Into Your Existing Repo

1. Copy `nextjs-export/src/` into your repo's `src/` folder (note: the single root layout now lives at `src/app/layout.tsx`, so remove the old `src/app/(main)/layout.tsx` if present).
2. Copy or merge `nextjs-export/next.config.ts`, `nextjs-export/tsconfig.json`, and `nextjs-export/package.json` (only standard packages already in your repo: `next`, `react`, `framer-motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`, `@calcom/embed-react`, `@vercel/analytics`).
3. Optionally copy `nextjs-export/public/` to pick up the optimized high-resolution web PNGs (reduced from 26MB/16MB/6.7MB to ~1MB full-color each with zero visual loss).

## Key Highlights & Fixes

- **Consistent single root layout**: `src/app/layout.tsx` wraps every route (including `not-found.tsx`) with `Inter` + `Instrument_Serif` (`next/font/google`), `MotionProvider`, idempotent global `SmoothScroll` (Lenis), `ScrollProgressBar`, `Navbar`, and `CtaFooter`.
- **Native Next.js APIs everywhere**: `"use client"` directives on interactive files, `next/link`, `next/image`, `usePathname` and `redirect` from `next/navigation`, and `@/public/...` static imports.
- **Full asset & path consistency**: All case-sensitive `paid_ads/` imports, `/work_brand.png`, `/work_web.png`, and service `.avif` icons are mapped cleanly.
- **Service page grid spacing fix**: All 8 service child pages, plus Pricing, Why Us, and Contact, use balanced 1/2/3-column card grids for **What's Included** and **Customers stories**.
- **Smooth animations & accessibility**: Lenis inertial scrolling (single instance safe even inside nested `<SmoothScroll>` wrappers), Framer Motion reveals & parallax hero, `data-lenis-prevent` on the mobile drawer, high-contrast `--primary-ink` (`#2f6904`), and `prefers-reduced-motion` support.
