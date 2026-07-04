import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, Container, Plane, TrainFront, type LucideIcon } from 'lucide-react'
import { cn, isCoarsePointer, prefersReducedMotion } from '@/lib/utils'

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

const HEADLINE: { text: string; from: number; accent?: boolean }[] = [
  { text: 'Unstoppable', from: -90 },
  { text: 'Equipment.', from: 90 },
  { text: 'Unrivalled Performance.', from: -90, accent: true },
]

const SUB_WORDS: { w: string; strong?: boolean }[] = [
  { w: 'Specialist' },
  { w: 'freight-handling' },
  { w: 'equipment' },
  { w: 'and' },
  { w: 'lifecycle' },
  { w: 'support' },
  { w: 'for' },
  { w: 'the' },
  { w: 'Air,', strong: true },
  { w: 'Rail', strong: true },
  { w: 'and' },
  { w: 'Port', strong: true },
  { w: 'sectors' },
  { w: '—' },
  { w: 'global' },
  { w: 'innovation,' },
  { w: 'supported' },
  { w: 'locally' },
  { w: 'across' },
  { w: 'Australia', strong: true },
  { w: '&', strong: true },
  { w: 'New', strong: true },
  { w: 'Zealand.', strong: true },
]

const SECTOR_CARDS: { label: string; caption: string; Icon: LucideIcon; to: string }[] = [
  { label: 'Air', caption: 'Ground Support Equipment', Icon: Plane, to: '/air' },
  { label: 'Rail', caption: 'Depot & Shunting', Icon: TrainFront, to: '/rail' },
  { label: 'Port', caption: 'Terminal Handling', Icon: Container, to: '/port' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [reduce] = useState(() => prefersReducedMotion())
  // Touch devices keep the one-shot entrance animations but skip the
  // continuous effects (ken-burns, scroll parallax) that cost frames.
  const [lite] = useState(() => isCoarsePointer())
  const [videoReady, setVideoReady] = useState(false)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [introDone, setIntroDone] = useState(false)

  // Wait for the intro/preloader to finish before the entrance plays.
  useEffect(() => {
    const done = () => setIntroDone(true)
    window.addEventListener('fq:intro-done', done)
    const fallback = window.setTimeout(done, 2600)
    return () => {
      window.removeEventListener('fq:intro-done', done)
      clearTimeout(fallback)
    }
  }, [])

  // Never hold the page hostage to the video — flip ready after a grace period.
  useEffect(() => {
    const t = window.setTimeout(() => setVideoReady(true), 1200)
    return () => clearTimeout(t)
  }, [])

  // Gentle scroll parallax on the whole composition.
  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 900], [0, -110])
  const contentOpacity = useTransform(scrollY, [0, 700], [1, 0])
  const bgY = useTransform(scrollY, [0, 900], [0, 90])

  const show = videoReady && introDone
  const D = (n: number) => (reduce ? 0 : n)

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-950"
    >
      {/* ————— Background: industrial video + engineered fallback ————— */}
      <motion.div className="absolute inset-0 z-0" style={reduce || lite ? undefined : { y: bgY }}>
        {/* Cinematic still fallback (also the frame under the video while it buffers) */}
        <motion.img
          src="/images/Air-Equipment-Background-Image.png"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-40 [filter:saturate(0.35)_contrast(1.08)]"
          initial={{ scale: 1.06 }}
          animate={reduce || lite ? { scale: 1.06 } : { scale: [1.06, 1.14] }}
          transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
        />

        {!videoFailed && (
          <video
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-1000',
              videoPlaying ? 'opacity-50' : 'opacity-0',
            )}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => {
              setVideoReady(true)
              setVideoPlaying(true)
            }}
            onError={() => {
              setVideoFailed(true)
              setVideoReady(true)
            }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}

        {/* Atmosphere + engineering texture */}
        <div className="aurora absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/30 to-ink-950/60" />
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="noise absolute inset-0 opacity-[0.05]" />
        {/* Yellow work-light behind the headline — a radial gradient costs
            nothing, unlike a 120px filter blur */}
        <div
          className="absolute -left-40 bottom-0 h-[34rem] w-[34rem]"
          style={{ background: 'radial-gradient(circle, rgba(255,196,0,0.09), transparent 65%)' }}
        />
      </motion.div>

      {/* ————— Foreground content — gated on video readiness ————— */}
      <AnimatePresence>
        {show && (
          <motion.div
            key="hero-content"
            className="relative z-10 flex flex-1 flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CornerBrackets />

            <motion.div
              className="container-fq flex flex-1 flex-col justify-center pb-10 pt-28 lg:pt-32"
              style={reduce || lite ? undefined : { y: contentY, opacity: contentOpacity }}
            >
              <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
                {/* ——— Left: messaging ——— */}
                <div>
                  <motion.span
                    className="eyebrow"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: D(0.8), ease: EXPO_OUT, delay: D(0.05) }}
                  >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
                    <span className="h-px w-8 bg-accent-400/70" />
                    Est. 2001 · Westmeadows, Victoria
                  </motion.span>

                  <h1 className="mt-6 font-display font-extrabold uppercase leading-[0.9]">
                    {HEADLINE.map((line, i) => (
                      <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                        <motion.span
                          className={cn(
                            'block will-change-transform',
                            line.accent
                              ? 'text-accent-400 glow-accent text-[clamp(1.9rem,4.1vw,4rem)]'
                              : 'text-white text-[clamp(3.4rem,8.4vw,8rem)]',
                          )}
                          initial={{ x: reduce ? 0 : line.from, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: D(1.1), ease: EXPO_OUT, delay: D(0.15 + i * 0.14) }}
                        >
                          {line.text}
                        </motion.span>
                      </span>
                    ))}
                  </h1>

                  <p className="mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
                    {SUB_WORDS.map(({ w, strong }, i) => (
                      <motion.span
                        key={`${w}-${i}`}
                        className={cn(
                          'inline-block will-change-transform',
                          strong ? 'font-semibold text-white' : 'text-ink-100/75',
                        )}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: D(0.7), ease: EXPO_OUT, delay: D(0.75 + i * 0.028) }}
                      >
                        {w}&nbsp;
                      </motion.span>
                    ))}
                  </p>

                  {/* Sector entry points */}
                  <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4">
                    {SECTOR_CARDS.map(({ label, caption, Icon, to }, i) => (
                      <motion.span
                        key={label}
                        className="inline-block"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: D(0.9), ease: EXPO_OUT, delay: D(1.05 + i * 0.1) }}
                      >
                        <Link to={to} className="group flex items-center gap-3">
                          <span className="relative grid h-[52px] w-[52px] place-items-center rounded-full border border-white/15 bg-white/[0.05] transition-all duration-500 ease-power group-hover:-translate-y-0.5 group-hover:border-accent-400/70 group-hover:bg-accent-400/10 group-hover:shadow-[0_0_32px_-6px_rgba(255,196,0,0.45)] md:backdrop-blur-sm">
                            <Icon className="h-5 w-5 text-ink-100/80 transition-colors duration-500 group-hover:text-accent-300" />
                          </span>
                          <span>
                            <span className="block font-display text-lg font-bold uppercase tracking-wide text-white transition-colors duration-300 group-hover:text-accent-300">
                              {label}
                            </span>
                            <span className="block text-[0.6rem] uppercase tracking-[0.16em] text-ink-300/80">
                              {caption}
                            </span>
                          </span>
                        </Link>
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* ——— Right: AU/NZ operations network ——— */}
                <motion.div
                  className="relative hidden lg:block"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: D(1.2), ease: EXPO_OUT, delay: D(0.55) }}
                >
                  <SectorNetwork reduce={reduce} />
                  <motion.p
                    className="mx-auto mt-5 max-w-sm text-center text-sm leading-relaxed text-ink-200/70"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: D(0.8), ease: EXPO_OUT, delay: D(1.5) }}
                  >
                    Delivering specialist equipment, trusted expertise and lifecycle support —
                    from consultation through maintenance and parts.
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>

            {/* ——— Bottom strip: positioning stat + CTA ——— */}
            <motion.div
              className="relative border-t border-white/10 bg-ink-950/70 md:bg-ink-950/40 md:backdrop-blur-md"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: D(1), ease: EXPO_OUT, delay: D(1.2) }}
            >
              <div className="container-fq flex flex-col gap-6 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-10">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl font-extrabold leading-none text-accent-400 sm:text-6xl">
                      03
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold uppercase tracking-wide text-white">
                        Core Industries
                      </span>
                      <span className="block text-[0.65rem] uppercase tracking-[0.28em] text-ink-300/80">
                        Air&ensp;•&ensp;Rail&ensp;•&ensp;Port
                      </span>
                    </span>
                  </div>

                  <div className="hidden h-10 w-px bg-white/10 md:block" />

                  <div className="hidden md:block">
                    <span className="block font-display text-lg font-bold uppercase tracking-wide text-white">
                      Since 2001
                    </span>
                    <span className="block text-[0.65rem] uppercase tracking-[0.28em] text-ink-300/80">
                      ISO 14001 · ISO 45001 certified
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <ScrollCue />
                  <PillCTA />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ————————————————————————————————————————————————
   Blueprint network — Australia & New Zealand with the
   three operating sectors wired together.
———————————————————————————————————————————————— */

const NODES = [
  { id: 'air', label: 'AIR', sub: 'GSE', x: 322, y: 205 },
  { id: 'rail', label: 'RAIL', sub: 'NETWORK', x: 205, y: 185 },
  { id: 'port', label: 'PORT', sub: 'TERMINALS', x: 82, y: 226 },
  { id: 'nz', label: 'NZ', sub: 'SUPPORT', x: 470, y: 268 },
] as const

const ROUTES = [
  'M 205 185 Q 264 178 322 205', // rail → air
  'M 82 226 Q 140 190 205 185', // port → rail
  'M 322 205 Q 398 218 470 268', // air → nz (Tasman arc)
  'M 278 266 Q 240 232 205 185', // hq → rail
]

function SectorNetwork({ reduce }: { reduce: boolean }) {
  const D = (n: number) => (reduce ? 0 : n)
  return (
    <div className="relative rounded-2xl border border-white/10 bg-ink-900/30 backdrop-blur-sm">
      {/* Frame chrome */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-200/70">
          FQ / Operations Network
        </span>
        <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-accent-300/90">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-400" />
          AU · NZ
        </span>
      </div>

      <svg viewBox="0 0 520 380" className="w-full" fill="none" aria-hidden>
        <defs>
          <pattern id="fq-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 26 0 L 0 0 0 26" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <radialGradient id="fq-node-glow" r="50%">
            <stop offset="0%" stopColor="rgba(255,196,0,0.35)" />
            <stop offset="100%" stopColor="rgba(255,196,0,0)" />
          </radialGradient>
        </defs>

        <rect width="520" height="380" fill="url(#fq-grid)" />

        {/* Australia — blueprint silhouette */}
        <motion.path
          d="M 68 158 L 84 138 L 123 128 L 152 108 L 185 91 L 205 86 L 219 90 L 232 106 L 240 124 L 252 108 L 258 88 L 264 76 L 272 92 L 280 112 L 292 132 L 306 160 L 322 184 L 336 198 L 330 222 L 322 242 L 314 262 L 296 268 L 281 270 L 262 258 L 246 262 L 232 250 L 214 244 L 196 234 L 172 230 L 148 228 L 118 236 L 92 240 L 75 240 L 68 220 L 62 196 L 64 180 Z"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
          fill="rgba(255,255,255,0.02)"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: D(2), ease: EXPO_OUT, delay: D(0.7) }}
        />
        {/* Tasmania */}
        <path
          d="M 288 288 L 300 286 L 302 300 L 292 306 Z"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.2"
          fill="rgba(255,255,255,0.02)"
        />
        {/* New Zealand */}
        <motion.path
          d="M 470 240 L 484 250 L 496 262 L 488 278 L 476 288 L 470 270 L 464 254 Z M 468 292 L 456 306 L 440 320 L 428 332 L 436 336 L 452 326 L 466 312 L 474 298 Z"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.2"
          fill="rgba(255,255,255,0.02)"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: D(1.4), ease: EXPO_OUT, delay: D(1) }}
        />

        {/* Connection routes — drawn in, then a live dash-flow on top */}
        {ROUTES.map((d, i) => (
          <g key={d}>
            <motion.path
              d={d}
              stroke="rgba(255,196,0,0.55)"
              strokeWidth="1.4"
              initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: D(1.3), ease: EXPO_OUT, delay: D(1 + i * 0.18) }}
            />
            {!reduce && (
              <motion.path
                d={d}
                className="route-flow"
                stroke="rgba(255,225,120,0.9)"
                strokeWidth="1.4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 2.2 + i * 0.18 }}
              />
            )}
          </g>
        ))}

        {/* HQ — Westmeadows VIC */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: D(0.7), delay: D(1.7) }}
        >
          <rect
            x={274}
            y={262}
            width={8}
            height={8}
            transform="rotate(45 278 266)"
            stroke="#ffc400"
            strokeWidth="1.4"
            fill="rgba(255,196,0,0.15)"
          />
          <line x1={286} y1={266} x2={318} y2={296} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <text x={324} y={294} fill="rgba(255,255,255,0.85)" fontSize="10" fontFamily="ui-monospace, monospace" letterSpacing="2">
            HQ · WESTMEADOWS
          </text>
          <text x={324} y={307} fill="rgba(255,255,255,0.4)" fontSize="8.5" fontFamily="ui-monospace, monospace" letterSpacing="1.5">
            37.67°S — 144.88°E
          </text>
        </motion.g>

        {/* Sector nodes */}
        {NODES.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: D(0.6), delay: D(1.25 + i * 0.15) }}
          >
            <circle cx={n.x} cy={n.y} r={16} fill="url(#fq-node-glow)" />
            {!reduce && (
              <motion.circle
                cx={n.x}
                cy={n.y}
                fill="none"
                stroke="rgba(255,196,0,0.5)"
                strokeWidth="1"
                initial={{ r: 5, opacity: 0.6 }}
                animate={{ r: 17, opacity: 0 }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: i * 0.65 }}
              />
            )}
            <circle cx={n.x} cy={n.y} r={4.5} fill="#ffc400" />
            <circle cx={n.x} cy={n.y} r={8} stroke="rgba(255,196,0,0.4)" strokeWidth="1" fill="none" />
            <text
              x={n.x}
              y={n.y - 16}
              textAnchor="middle"
              fill="rgba(255,255,255,0.92)"
              fontSize="11"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
              letterSpacing="2.5"
            >
              {n.label}
            </text>
            <text
              x={n.x}
              y={n.y + 24}
              textAnchor="middle"
              fill="rgba(255,255,255,0.38)"
              fontSize="7.5"
              fontFamily="ui-monospace, monospace"
              letterSpacing="2"
            >
              {n.sub}
            </text>
          </motion.g>
        ))}

        {/* Crosshair ticks */}
        <g stroke="rgba(255,255,255,0.18)" strokeWidth="1">
          <path d="M 20 20 h 10 M 20 20 v 10" />
          <path d="M 500 20 h -10 M 500 20 v 10" />
          <path d="M 20 360 h 10 M 20 360 v -10" />
          <path d="M 500 360 h -10 M 500 360 v -10" />
        </g>
      </svg>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.25em] text-ink-300/60">
        <span>Air / Rail / Ports &amp; Terminals</span>
        <span>REF — FQ-2001-AU</span>
      </div>
    </div>
  )
}

/* Premium animated SVG pill button — border draws itself on hover. */
function PillCTA() {
  const onClick = () => {
    const el = document.getElementById('sectors')
    if (!el) return
    const lenis = (window as any).__lenis
    if (lenis) lenis.scrollTo(el)
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex h-[58px] w-[228px] shrink-0 items-center justify-center overflow-hidden rounded-full"
      aria-label="Explore equipment"
    >
      {/* Resting border */}
      <span className="absolute inset-0 rounded-full border border-white/20 transition-colors duration-500 group-hover:border-white/5" />
      {/* Yellow border that draws around the pill */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 228 58" fill="none" aria-hidden>
        <rect
          x="1"
          y="1"
          width="226"
          height="56"
          rx="28"
          pathLength={100}
          strokeWidth="2"
          className="stroke-accent-400 [stroke-dasharray:100] [stroke-dashoffset:100] transition-[stroke-dashoffset] duration-700 ease-power group-hover:[stroke-dashoffset:0]"
        />
      </svg>
      {/* Soft fill on hover */}
      <span className="absolute inset-0 rounded-full bg-accent-400/0 transition-colors duration-500 group-hover:bg-accent-400/10" />

      <span className="relative flex items-center gap-3">
        <span className="font-display text-base font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 group-hover:text-accent-300">
          Explore Equipment
        </span>
        <span className="relative grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-accent-400 text-ink-950">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-power group-hover:-translate-y-6 group-hover:translate-x-6" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-power group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      </span>
    </button>
  )
}

function ScrollCue() {
  return (
    <div className="hidden items-center gap-3 xl:flex" aria-hidden>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ink-300/60">
        Scroll
      </span>
      <span className="relative h-8 w-px overflow-hidden bg-white/15">
        <span className="absolute inset-x-0 top-0 h-3 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-accent-400" />
      </span>
    </div>
  )
}

function CornerBrackets() {
  const base = 'pointer-events-none absolute z-10 hidden h-9 w-9 border-accent-400/30 sm:block'
  return (
    <>
      <div className={`${base} left-5 top-24 border-l border-t`} />
      <div className={`${base} right-5 top-24 border-r border-t`} />
    </>
  )
}
