# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static marketing/information website for a Thai school (โรงเรียนท่ามะกาปุญสิริวิทยา). Next.js 14 App Router + Chakra UI. There is **no backend, database, or API** — all content (news, personnel, school info) is hardcoded in `constants.ts` files and rendered from images in `public/images/`. "Adding content" means editing a constants file and dropping image files into `public/`.

## Commands

```bash
yarn dev      # dev server at http://localhost:3000 (yarn is the package manager — yarn.lock is committed)
yarn build    # production build
yarn start    # serve production build
yarn lint     # next lint (eslint-config-next, core-web-vitals)
```

Node 20.17.0 (see `.tool-versions`). No test suite exists.

## Architecture

**App Router pages are thin re-export wrappers.** Every file under `app/**/page.tsx` just re-exports a component from `features/` and attaches `metadata`. The real UI lives in `features/`. Example:

```tsx
// app/news/[newsType]/page.tsx
import Page from "@/features/news/pages";
export default Page;
export const metadata: Metadata = { title: "..." };
```

So to find/edit a page's actual code, go to the matching `features/<feature>/pages/` directory, not `app/`.

**Feature structure:** `features/<feature>/{pages,components,constants.ts}`. `pages/index.tsx` is the route component; `components/` holds its sections (often `Section1.tsx`, `Section2.tsx`...); `constants.ts` holds the static content data.

**Path alias:** `@/*` maps to the repo root (e.g. `@/components`, `@/features/news/pages`, `@/public/images/...`).

**Almost everything is a Client Component** (`"use client"`) because Chakra UI and the responsive hooks require it. `app/layout.tsx` itself is a client component wrapping children in `Providers` (Chakra) → `MainLayout` (fixed navbar + footer).

## Key conventions

- **Static content as data + images.** Content lives in `constants.ts` as arrays/objects of `{ slug, image, heading, description }`, with images imported as static assets from `public/images/`. News routing keys off `newsInfo = { event, "press-release" }` indexed by the `[newsType]` route param; the `[slug]` page does a `.find()` over the array. Personnel pages map a `[group]` param to image-filename arrays in `features/personnel-info/constants.ts`.
- **Navigation is centralized** in `components/Layout/constants.ts` — a 3-level menu (`navbarLinks`) driven by the `MENU_SLUG` / `SUB_MENU_SLUG` / `SUB_SUB_MENU_SLUG` enums, shared by `Navbar`, `NavbarMobile`, and breadcrumbs. Add/rename routes here so all menus and breadcrumbs stay consistent.
- **Theming** is in `app/theme.tsx` (Chakra `extendTheme`): brand colors `brand.primary` (#9900FF) and `brand.background`, Kanit as the Thai heading/body font. Fonts are configured in `app/fonts.ts`.
- **Responsive logic** uses the hooks in `libs/hooks/useMedia.tsx` (`useMedia`, `useIsMobile`, `useIsLessThanTablet`) over Chakra breakpoints — prefer these over ad-hoc `useBreakpointValue`.
- Shared presentational components (`Card`, `HeadingUnderline`, `Slider`, etc.) are barrel-exported from `@/components`.
- Content text is in Thai (`<html lang="th">`); page titles are typically the school name.
- Remote images must have their host whitelisted in `next.config.mjs` (`images.domains`).
