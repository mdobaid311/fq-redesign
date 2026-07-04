import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { isCoarsePointer, prefersReducedMotion } from '@/lib/utils'

/**
 * Wires Lenis smooth-scrolling into GSAP's ticker so ScrollTrigger stays
 * perfectly in sync. Disabled for reduced-motion users and on touch devices —
 * phones scroll best natively, and skipping Lenis also frees its rAF loop.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || isCoarsePointer()) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    // expose for anchor navigation
    ;(window as any).__lenis = lenis

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      ;(window as any).__lenis = undefined
    }
  }, [])
}
