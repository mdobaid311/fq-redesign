import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import type { Sector } from '@/data/sectors'

/**
 * Apple-style pinned "exploded view": the flagship product stays pinned while
 * spec callouts scrub in around it as the user scrolls. Follows the inner-pin
 * pattern (pin the wrapper, never the React-tracked section) and uses explicit
 * fromTo tweens throughout (see gsap-react-gotchas).
 */
export function EquipmentSpotlight({ sector }: { sector: Sector }) {
  const section = useRef<HTMLElement>(null)
  const pinWrap = useRef<HTMLDivElement>(null)
  const s = sector.spotlight

  useEffect(() => {
    const mm = gsap.matchMedia()

    // Desktop — pinned scrub story
    mm.add('(min-width: 1024px)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: section.current,
          pin: pinWrap.current,
          start: 'top top',
          end: '+=220%',
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo('.spt-header', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          '.spt-img',
          { scale: 0.7, y: 80, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 1 },
          '-=0.3',
        )
        .fromTo('.spt-c0', { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 })
        .fromTo('.spt-c1', { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, '-=0.35')
        .fromTo('.spt-c2', { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, '-=0.2')
        .fromTo('.spt-c3', { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, '-=0.35')
        .fromTo('.spt-cta', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .to('.spt-img', { scale: 1.04, duration: 0.8, ease: 'power1.inOut' }, '-=0.4')
    })

    // Mobile / tablet — simple staggered reveals, no pin
    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        '.spt-header, .spt-img',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: section.current, start: 'top 75%', once: true },
        },
      )
      gsap.fromTo(
        '.spt-callout',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.spt-stage', start: 'top 70%', once: true },
        },
      )
      gsap.fromTo(
        '.spt-cta',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.spt-cta', start: 'top 88%', once: true },
        },
      )
    })

    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [sector.slug])

  const callouts = s.callouts

  return (
    <section ref={section} className="relative border-t border-white/10 bg-ink-950">
      <div
        ref={pinWrap}
        className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:h-[100svh] lg:py-0"
      >
        {/* Décor */}
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${sector.accent}26, transparent 70%)` }}
        />

        <div className="container-fq relative">
          {/* Header */}
          <div className="spt-header text-center">
            <span className="eyebrow justify-center">
              <span className="h-px w-8 bg-accent-400/70" />
              Equipment spotlight · {s.oem}
            </span>
            <h2 className="display-title mt-4 text-3xl text-white sm:text-4xl lg:text-5xl">
              {s.name}
            </h2>
            <p className="mt-3 text-ink-200/70">{s.tagline}</p>
          </div>

          {/* Stage — one grid so mobile stacks in reading order (01→04) while
              desktop places callouts either side of the pinned product. */}
          <div className="spt-stage mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-[1fr_1.5fr_1fr] lg:grid-rows-2 lg:items-center lg:gap-x-8 lg:gap-y-10">
            {/* Product */}
            <div className="spt-img relative mb-2 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0">
              <div
                className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-60 blur-2xl"
                style={{ background: `radial-gradient(circle, ${sector.accent}33, transparent 70%)` }}
              />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/50 sm:p-10">
                <img
                  src={s.image}
                  alt={s.name}
                  className="mx-auto h-[30vh] w-full object-contain lg:h-[38vh]"
                  loading="lazy"
                />
              </div>
            </div>

            <Callout index={0} data={callouts[0]} accent={sector.accent} className="spt-c0 lg:col-start-1 lg:row-start-1" align="right" />
            <Callout index={1} data={callouts[1]} accent={sector.accent} className="spt-c1 lg:col-start-3 lg:row-start-1" />
            <Callout index={2} data={callouts[2]} accent={sector.accent} className="spt-c2 lg:col-start-1 lg:row-start-2" align="right" />
            <Callout index={3} data={callouts[3]} accent={sector.accent} className="spt-c3 lg:col-start-3 lg:row-start-2" />
          </div>

          {/* CTA */}
          <div className="spt-cta mt-10 flex justify-center lg:mt-12">
            <Link to="/contact" className="btn-light">
              Enquire about the {s.oem} range
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Callout({
  index,
  data,
  accent,
  className,
  align = 'left',
}: {
  index: number
  data: { title: string; body: string }
  accent: string
  className?: string
  align?: 'left' | 'right'
}) {
  return (
    <div
      className={`spt-callout card-glass p-5 lg:p-6 ${align === 'right' ? 'lg:text-right' : ''} ${className ?? ''}`}
    >
      <span
        className="font-mono text-xs font-bold uppercase tracking-widest"
        style={{ color: accent }}
      >
        0{index + 1}
      </span>
      <h3 className="mt-2 font-display text-base font-semibold text-white lg:text-lg">
        {data.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{data.body}</p>
    </div>
  )
}
