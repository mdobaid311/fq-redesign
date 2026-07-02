import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText } from '@/lib/gsap'
import { cn, prefersReducedMotion } from '@/lib/utils'

type KineticTitleProps = {
  children: ReactNode
  as?: ElementType
  className?: string
  stagger?: number
  delay?: number
  start?: string
}

/**
 * Line-masked kinetic title reveal (GSAP SplitText 3.13).
 *
 * Splits into LINES only (chars/words would strip `background-clip: text`
 * gradients — see gsap-react-gotchas), wraps each line in an overflow mask
 * and slides them up as the element scrolls into view. `autoSplit` re-splits
 * on font load / resize and re-runs the returned tween automatically.
 */
export function KineticTitle({
  children,
  as: Tag = 'h2',
  className,
  stagger = 0.09,
  delay = 0,
  start = 'top 85%',
}: KineticTitleProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 })
      return
    }

    let split: SplitText | undefined
    const ctx = gsap.context(() => {
      split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'kt-line',
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(el, { opacity: 1 })
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1,
            delay,
            ease: 'power4.out',
            stagger,
            scrollTrigger: { trigger: el, start, once: true },
          })
        },
      })
    }, el)

    return () => {
      ctx.revert()
      split?.revert()
    }
  }, [delay, stagger, start])

  return (
    <Tag ref={ref as never} className={cn('opacity-0', className)}>
      {children}
    </Tag>
  )
}
