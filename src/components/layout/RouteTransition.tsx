import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/utils'
import { LogoMark } from '@/components/ui/Logo'

/**
 * Cinematic curtain wipe on route changes. The overlay mounts synchronously
 * (useLayoutEffect) so it covers the new page before its first paint — which
 * also hides the instant scroll-to-top jump — then sweeps away in staggered
 * panels. The very first load is handled by the Preloader instead.
 */
export function RouteTransition() {
  const { pathname } = useLocation()
  const first = useRef(true)
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  // Cover before paint on every route change (except initial load)
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (prefersReducedMotion()) return
    setActive(true)
  }, [pathname])

  // Sweep away once mounted
  useEffect(() => {
    if (!active || !root.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setActive(false) })
      tl.fromTo(
        '.rt-mark',
        { opacity: 0, scale: 0.75 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out' },
      )
        .to('.rt-mark', { opacity: 0, scale: 1.1, duration: 0.25, ease: 'power2.in' }, '+=0.1')
        .to(
          '.rt-panel',
          {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 0.7,
            stagger: 0.06,
            ease: 'power4.inOut',
          },
          '-=0.15',
        )
    }, root)
    return () => ctx.revert()
  }, [active])

  if (!active) return null

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-[90]">
      <div className="absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rt-panel h-full flex-1 origin-top bg-ink-900" />
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <LogoMark className="rt-mark h-14 w-auto opacity-0 drop-glow" />
      </div>
    </div>
  )
}
