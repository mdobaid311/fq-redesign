import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/utils'
import { LogoMark } from '@/components/ui/Logo'

export function Preloader() {
  const root = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    // Only play the full intro once per browser session.
    const seen = sessionStorage.getItem('fq:intro')
    if (seen || prefersReducedMotion()) {
      window.dispatchEvent(new Event('fq:intro-done'))
      setGone(true)
      return
    }
    sessionStorage.setItem('fq:intro', '1')

    const ctx = gsap.context(() => {
      const counter = { v: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          window.dispatchEvent(new Event('fq:intro-done'))
          setGone(true)
        },
      })

      tl.from('.pre-mark', { scale: 0.6, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.pre-word', { yPercent: 120, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
        .to(
          counter,
          {
            v: 100,
            duration: 1.6,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = String(Math.round(counter.v))
            },
          },
          '-=0.4',
        )
        .to('.pre-bar-fill', { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, '<')
        .to('.pre-inner', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' }, '+=0.15')
        .to(
          '.pre-panel',
          { scaleY: 0, transformOrigin: 'top', duration: 0.8, stagger: 0.08, ease: 'power4.inOut' },
          '-=0.2',
        )
    }, root)

    return () => ctx.revert()
  }, [])

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden">
      {/* Sliding panels */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="pre-panel h-full flex-1 bg-ink-950" />
        ))}
      </div>

      {/* Center content */}
      <div className="pre-inner absolute inset-0 flex flex-col items-center justify-center">
        <LogoMark className="pre-mark h-16 w-auto drop-glow" />
        <div className="mt-5 overflow-hidden">
          <span className="pre-word block font-display text-3xl font-bold lowercase tracking-tight text-white">
            freightquip
          </span>
        </div>

        <div className="mt-10 h-px w-56 overflow-hidden bg-white/10">
          <div className="pre-bar-fill h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-signal-400" />
        </div>
        <div className="mt-4 flex w-56 items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.3em] text-ink-300/70">
          <span>Loading</span>
          <span>
            <span ref={countRef}>0</span>%
          </span>
        </div>
      </div>
    </div>
  )
}
