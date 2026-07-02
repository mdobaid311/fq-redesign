# Freightquip — Web Application

A brand-new, production-grade marketing site for **Freightquip**, an Australian supplier of
specialist freight-handling equipment across the **Air, Rail & Port** sectors. Rebuilt from the
ground up with a modern React stack, cinematic motion and a fully responsive, mobile-first design.

> _Unstoppable Equipment. Unrivalled Performance._

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | **React 18 + TypeScript** (Vite) |
| Routing | React Router v6 |
| Styling | **Tailwind CSS** + CSS variables + custom design tokens |
| 3D / WebGL | **Three.js** + React Three Fiber (particle "freight network" hero) |
| Scroll story | **GSAP ScrollTrigger** — pinned Apple-style horizontal sector storytelling |
| Kinetic type | **GSAP SplitText** char reveals + scramble/decode effects |
| Motion | **Framer Motion** (reveals, tilt cards, page transitions) |
| Scroll | **Lenis** smooth scrolling synced to GSAP ticker |
| Icons | Lucide React |
| Fonts | Sora (display) + Aptos (brand) + Inter |

## Signature interactions

- **Preloader** intro with animated counter + panel reveal (once per session).
- **WebGL hero** — a rotating particle globe + undulating data-wave with cursor parallax, HUD brackets, a scramble "systems online" status line and decoding kinetic headline.
- **Pinned horizontal storytelling** — the Air / Rail / Port section pins and scrubs sideways as you scroll (desktop), stacks gracefully on mobile.
- **Equipment Spotlight** — each sector page pins its flagship product while numbered spec callouts scrub in around it (Apple product-page style); stacks in reading order on mobile.
- **Route-transition wipe** — staggered curtain panels with the logo mark sweep between pages (also hides the scroll-restore jump).
- **Kinetic titles site-wide** (SplitText line-mask reveals), scroll strip, stat counters, aurora + film-grain, magnetic buttons, 3D tilt cards and a blended custom cursor.

> Note: `React.StrictMode` is intentionally omitted (`src/main.tsx`) because its dev double-invocation conflicts with GSAP ScrollTrigger pinning. See `src/components/home/HorizontalSectors.tsx` for the inner-pin pattern.

## Design system

The palette is derived directly from the Freightquip logo mark:

- **Ink** — deep ocean navy base (`#04121c`)
- **Sky** — brand blue (`#27aae1`)
- **Signal** — accent green (`#39b54a`)
- **Ember** — accent orange (`#F37021`)

Tokens live in [`tailwind.config.js`](tailwind.config.js) and [`src/index.css`](src/index.css).

## Pages

Home · About · OEM Partners · Air · Rail · Port · Careers · Contact · Blog · Spare Parts ·
Rental & Used · 404

Air / Rail / Port are driven by a single data-driven template
([`src/components/sectors/SectorPage.tsx`](src/components/sectors/SectorPage.tsx)) fed from
[`src/data/sectors.ts`](src/data/sectors.ts).

## Project structure

```
src/
  components/
    home/        # hero, sector showcase, stats, commitment, process, news…
    layout/      # navbar (mega-menu + mobile), footer, page hero, layout shell
    sectors/     # shared sector page template
    ui/          # reveal, counter, marquee, magnetic, cursor, logo, CTA…
  data/          # all site content (site, sectors, partners, clients, team, content)
  hooks/         # useSmoothScroll (Lenis + GSAP)
  pages/         # one file per route
```

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Notes

- Content and imagery are adapted from the original Freightquip site (see `../images`).
- The contact form is client-side only (success state mocked) — wire it to your backend / HubSpot.
- Fully keyboard-accessible nav, reduced-motion support, and responsive from 320px up.
