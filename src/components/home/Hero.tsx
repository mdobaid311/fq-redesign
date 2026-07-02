import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plane, Train, Ship, ArrowUpRight, ArrowDown } from 'lucide-react'
import { gsap, SplitText } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/utils'
import { useScramble } from '@/hooks/useScramble'
import { Magnetic } from '@/components/ui/Magnetic'

const HeroCanvas = lazy(() => import('@/components/three/HeroCanvas'))

const sectorChips = [
  { name: 'Air', Icon: Plane, coord: '−37.66°  144.84°' },
  { name: 'Rail', Icon: Train, coord: 'NETWORK · AU/NZ' },
  { name: 'Port', Icon: Ship, coord: 'TERMINAL · LIVE' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const headline = useRef<HTMLHeadingElement>(null)
  const [ready, setReady] = useState(false)

  // Wait for the intro/preloader to finish before the entrance plays.
  useEffect(() => {
    const done = () => setReady(true)
    window.addEventListener('fq:intro-done', done)
    const fallback = window.setTimeout(done, 2600)
    return () => {
      window.removeEventListener('fq:intro-done', done)
      clearTimeout(fallback)
    }
  }, [])

  // Entrance + scroll parallax. Runs once after `ready`; SplitText is applied here
  // (after the ready re-render) and the Hero never re-renders again, so React and
  // GSAP never fight over the split DOM.
  useEffect(() => {
    if (!ready || !root.current) return
    if (prefersReducedMotion()) {
      gsap.set('.hero-anim, .hero-eyebrow, .hero-sub, .hero-cta', { opacity: 1, y: 0 })
      gsap.set(headline.current, { opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      const split = new SplitText(headline.current, { type: 'chars,words', charsClass: 'split-char' })
      gsap.set(headline.current, { opacity: 1 })

      // fromTo with explicit end values — .from() can capture a stale "end"
      // when Tailwind transition-* classes are mid-flight on the same elements.
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('.hero-brackets', { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 1 })
        .fromTo('.hero-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
        .from(split.chars, { yPercent: 120, opacity: 0, rotateX: -90, stagger: 0.02, duration: 1 }, '-=0.4')
        .fromTo('.hero-sub', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
        .fromTo('.hero-cta', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.7 }, '-=0.5')
        .fromTo('.hero-chip', { opacity: 0, x: 24 }, { opacity: 1, x: 0, stagger: 0.08, duration: 0.6 }, '-=0.6')
        .fromTo('.hero-cue', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.3')

      gsap.to('.hero-content', {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-canvas', {
        yPercent: 12,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)

    return () => ctx.revert()
  }, [ready])

  return (
    <section ref={root} className="relative h-[100svh] min-h-[720px] overflow-hidden bg-ink-950">
      {/* Fallback aurora + WebGL */}
      <div className="hero-canvas absolute inset-0">
        <div className="aurora absolute inset-0 opacity-70" />
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
      </div>

      {/* Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/80 via-transparent to-ink-950/50" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.35]" />

      <HudBrackets />
      <StatusLine />

      {/* Content */}
      <div className="hero-content container-fq relative flex h-full flex-col justify-center pb-14 pt-28 sm:pb-0">
        <div className="max-w-4xl">
          <span className="hero-eyebrow eyebrow">
            <span className="h-px w-8 bg-sky-400/70" />
            Freight handling equipment · Since 2001
          </span>

          <h1
            ref={headline}
            className="display-title mt-5 text-[clamp(2.25rem,8.5vw,7.5rem)] text-white opacity-0 drop-glow sm:mt-6"
            style={{ perspective: 800 }}
          >
            Unstoppable Equipment.
            <br />
            <span className="text-sky-300 glow-sky">Unrivalled Performance.</span>
          </h1>

          <p className="hero-sub mt-6 max-w-md text-base leading-relaxed text-ink-100/80 sm:mt-8 sm:max-w-xl sm:text-lg">
            Specialist equipment and lifecycle support for the{' '}
            <span className="font-semibold text-white">Air, Rail &amp; Port</span> sectors across
            Australia &amp; New Zealand — engineered to keep your operation moving.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
            <Magnetic strength={0.25} className="inline-block">
              <Link to="/contact" className="hero-cta btn-ember text-base">
                Request a Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.25} className="inline-block">
              <Link to="/about" className="hero-cta btn-ghost text-base">
                Discover Freightquip
              </Link>
            </Magnetic>
          </div>
        </div>

        <SectorChips />
      </div>

      {/* Scroll cue */}
      <div className="hero-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-ink-200/60 sm:flex">
        <ArrowDown className="h-4 w-4 animate-bounce" />
        Scroll to explore
      </div>
    </section>
  )
}

/* Isolated so its per-frame state updates never re-render the split <h1>. */
function StatusLine() {
  const { display } = useScramble('SYSTEMS ONLINE · FREIGHT NETWORK ACTIVE', { delay: 2400 })
  return (
    <div className="hero-brackets pointer-events-none absolute left-1/2 top-24 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.35em] text-sky-300/70 md:flex">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-400" />
      {display}
    </div>
  )
}

function SectorChips() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % sectorChips.length), 3200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="hidden sm:absolute sm:bottom-12 sm:right-12 sm:flex sm:flex-col sm:items-end sm:gap-3">
      {sectorChips.map((s, i) => (
        <div
          key={s.name}
          className={`hero-chip flex items-center gap-3 rounded-xl border px-4 py-2.5 backdrop-blur-md transition-all duration-500 ${
            i === active ? 'border-sky-400/60 bg-white/10' : 'border-white/10 bg-white/[0.02]'
          }`}
        >
          <s.Icon className={`h-4 w-4 transition-colors ${i === active ? 'text-sky-300' : 'text-ink-300'}`} />
          <div className="text-right">
            <span className="block text-sm font-semibold text-white">{s.name}</span>
            <span className="block font-mono text-[0.6rem] uppercase tracking-widest text-ink-300/70">
              {s.coord}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function HudBrackets() {
  const base = 'hero-brackets pointer-events-none absolute h-10 w-10 border-sky-400/40'
  return (
    <>
      <div className={`${base} left-6 top-24 border-l border-t`} />
      <div className={`${base} right-6 top-24 border-r border-t`} />
      <div className={`${base} bottom-6 left-6 border-b border-l`} />
      <div className={`${base} bottom-6 right-6 border-b border-r`} />
    </>
  )
}
