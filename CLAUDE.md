# Bready - Bread Information PWA

| Field | Value |
|-------|-------|
| **Status** | Active |
| **Priority** | Medium |
| **Owner** | Nathan |
| **Category** | personal |
| **Task ID** | 90 |

---

## Quick Context

A visually rich Progressive Web App for browsing bread varieties and recipes. Personal/family use, installable on phones, works offline in the kitchen. Features playful interactive elements like a dough kneading simulator and flour particle effects.

---

## Project History

`TIMELINE.md`: grep on demand; open work: the Cluster Kanban, named at session start

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Bun |
| Frontend | React 19 + Vite 7 |
| Styling | TailwindCSS v4 |
| Animation | Framer Motion |
| Creative | p5.js |
| Icons | Lottie (lottie-react) |
| Routing | React Router v7 |
| PWA | vite-plugin-pwa |

---

## Design Context

`PRODUCT.md` (users, tone, principles) and `DESIGN.md` (palette, type, motion, sound, localStorage keys) at project root - read both before UI work.

The creative and kitchen feature lists are in `DESIGN.md` (Feature lists).

---

## Deployment

| Environment | URL |
|-------------|-----|
| **Production** | https://natman3000.github.io/bready/ |
| **Repository** | https://github.com/NatMan3000/bready |

Deployed via GitHub Actions on push to main.

---

## Commands

```bash
bun run dev      # Start dev server (http://localhost:5173)
bun run build    # Production build
bun run preview  # Preview production build
```

---
