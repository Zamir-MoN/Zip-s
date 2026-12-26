# Zip's — Stay for pie

Interactive editorial cafe website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **inline SVG**, and **GSAP + ScrollTrigger**.

## Features

- **Editorial Hero & Overlapping Welcome Section**: Oversized `Slow Morning` handwritten typography (`STAY FOR PIE`), floating cherry pie cutout overlapping the cobalt-to-cream seam, separated slice, `$6` sticker, and continuous hand-drawn SVG ribbons.
- **Morphing Navigation Header**: Transparent full-width bar over the hero that morphs into a floating cobalt pill on scroll, hides automatically at the footer, and adapts to a mobile pill + slide-down drawer.
- **Organic Menu & Pickup Order Drawer**: Three categories (`Breakfast`, `Lunch`, `Coffee and pie`) with wavy organic SVG tile masks, skewed price stickers, breaking-out cutout plates, and a slide-over pickup bag drawer.
- **Interactive Draggable Lazy Susan**: Rounded annular arc wheel spanning the viewport with per-dish active tile colors, momentum drag-to-spin physics, horizontal touch/trackpad swipe, hover lift & brightening, direct plate click selection, and keyboard arrow controls.
- **One Long Table Timeline**: Pinned horizontal scroll-driven tabletop (`6 am`–`3 pm`) on desktop and smooth horizontal touch swipe on mobile.
- **On the Line Clothesline Gallery**: Tilted Polaroid gallery clipped along a wavy cobalt SVG line with alternating coral/sky clothespins and organic social badges.
- **Pull Up a Chair Reservations**: Interactive 8-spindle chair party selector (`1–8` guests) with live `TABLE FOR X` counter, validated booking form, and `POST /api/reservations` API endpoint returning a `ZIP-...` booking reference.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19
- **Styling**: Tailwind CSS v4 + custom CSS variables & locally hosted `@font-face` (`Slow Morning`, `General Sans`)
- **Animation**: GSAP 3 + ScrollTrigger (with `prefers-reduced-motion` support)
- **Language**: TypeScript 5
