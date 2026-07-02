import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/utils'
import { cn } from '@/lib/utils'

/**
 * A giant scrolling word band whose horizontal position is driven by scroll —
 * it speeds up and skews with scroll velocity, then eases back. Apple/awwwards vibe.
 */
export function KineticStrip({
  text = 'AIR — RAIL — PORT —',
  className,
  baseSpeed = 0.5,
}: {
  text?: string
  className?: string
  baseSpeed?: number
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !inner.current) return
    const el = inner.current
    let x = 0
    let direction = -1

    const half = () => el.scrollWidth / 2

    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        direction = self.direction === -1 ? 1 : -1
      },
    })

    const ticker = () => {
      const velo = ScrollTrigger.isInViewport?.(el) === false ? 0 : 1
      x += direction * baseSpeed * velo
      const h = half()
      if (x <= -h) x += h
      if (x > 0) x -= h
      gsap.set(el, { x })
    }
    gsap.ticker.add(ticker)

    return () => {
      gsap.ticker.remove(ticker)
      st.kill()
    }
  }, [baseSpeed])

  return (
    <div ref={wrap} className={cn('relative overflow-hidden py-6', className)}>
      <div ref={inner} className="flex w-max whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, i) => (
          <span
            key={i}
            className="font-display text-[13vw] font-bold uppercase leading-none tracking-tight text-transparent lg:text-[9vw]"
            style={{ WebkitTextStroke: '1.5px rgba(39,170,225,0.35)' }}
          >
            {text}&nbsp;{text}&nbsp;
          </span>
        ))}
      </div>
    </div>
  )
}
