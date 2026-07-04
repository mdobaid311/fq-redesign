import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plane, Train, Ship, type LucideIcon } from 'lucide-react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { sectors } from '@/data/sectors'

const icons: Record<string, LucideIcon> = { air: Plane, rail: Train, port: Ship }

export function HorizontalSectors() {
  const section = useRef<HTMLElement>(null)
  const pinWrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const el = track.current!
      const getScroll = () => Math.max(0, el.scrollWidth - window.innerWidth)

      const tween = gsap.to(el, {
        x: () => -getScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: pinWrap.current, // pin the INNER wrapper, never the React-tracked <section>
          start: 'top top',
          end: () => '+=' + getScroll(),
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })

      // NOTE: containerAnimation must be the TWEEN itself, not tween.scrollTrigger.
      const panels = gsap.utils.toArray<HTMLElement>('.hsec-panel')
      panels.forEach((panel) => {
        const img = panel.querySelector('.hsec-img')
        if (img) {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: 'none',
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        }
      })
    })

    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} id="sectors" className="relative bg-ink-950">
      <div ref={pinWrap} className="relative lg:h-[100svh] lg:overflow-hidden">
        {/* Header */}
        <div className="container-fq relative z-20 pt-20 lg:absolute lg:inset-x-0 lg:top-10 lg:pt-0">
          <div className="flex items-center justify-between">
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent-400/70" />
              What we do · 3 sectors
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-[0.3em] text-ink-300/60 lg:block">
              Scroll ↓ · drift through
            </span>
          </div>
        </div>

        {/* Track */}
        <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row">
          {sectors.map((s, i) => {
            const Icon = icons[s.slug]
            return (
              <article
                key={s.slug}
                className="hsec-panel relative flex min-h-[90vh] w-full items-center overflow-hidden lg:h-[100svh] lg:w-screen"
              >
                <div className="absolute inset-0 overflow-hidden">
                  <img src={s.heroImage} alt={s.title} loading="lazy" decoding="async" className="hsec-img absolute inset-0 h-full w-[125%] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/30" />
                  <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/20 to-transparent" />
                  <div
                    className="absolute inset-0 opacity-40 mix-blend-screen"
                    style={{ background: `radial-gradient(60% 60% at 30% 60%, ${s.accent}33, transparent 70%)` }}
                  />
                </div>

                <div className="container-fq relative z-10">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-4">
                      <span
                        className="font-display text-[6rem] font-bold leading-none sm:text-[9rem]"
                        style={{ color: s.accent, WebkitTextStroke: '1px rgba(255,255,255,0.15)' }}
                      >
                        0{i + 1}
                      </span>
                      <div
                        className="grid h-16 w-16 place-items-center rounded-2xl border border-white/20 backdrop-blur-md"
                        style={{ backgroundColor: `${s.accent}22` }}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    <span className="eyebrow mt-4">{s.eyebrow}</span>
                    <h3 className="display-title mt-3 text-5xl text-white sm:text-7xl">{s.title}</h3>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-100/85">{s.intro}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-white backdrop-blur-sm">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <Link to={`/${s.slug}`} className="btn-light">
                        Explore {s.name}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <span className="font-mono text-xs uppercase tracking-widest text-ink-200/60">
                        {s.products.length}+ product lines · {s.categories.length} categories
                      </span>
                    </div>
                  </div>
                </div>

                <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex">
                  {sectors.map((x, xi) => (
                    <span
                      key={x.slug}
                      className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                        xi === i ? 'text-accent-300' : 'text-ink-300/40'
                      }`}
                    >
                      {x.name}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        {/* Progress */}
        <div className="absolute bottom-8 left-1/2 z-20 hidden h-px w-64 -translate-x-1/2 overflow-hidden bg-white/15 lg:block">
          <div ref={progressRef} className="h-full origin-left bg-gradient-to-r from-accent-400 to-signal-400" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  )
}
