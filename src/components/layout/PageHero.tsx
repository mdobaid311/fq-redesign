import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/utils'
import { KineticTitle } from '@/components/ui/KineticTitle'

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  accent = '#ffc400',
  tags,
  children,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  image: string
  accent?: string
  tags?: string[]
  children?: ReactNode
}) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set('.ph-anim', { opacity: 1, y: 0 })
        return
      }

      // Entrance — cinematic image settle + staggered meta
      gsap.fromTo(
        '.ph-img',
        { scale: 1.18, opacity: 0.35 },
        { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' },
      )
      gsap.from('.ph-anim', {
        y: 26,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.25,
      })

      // Scroll parallax — image drifts down, content lifts & fades
      gsap.to('.ph-img', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.ph-content', {
        yPercent: -12,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={root}
      className="relative flex min-h-[78vh] items-end overflow-hidden bg-ink-950 pb-16 pt-40 sm:min-h-[85vh]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img src={image} alt="" aria-hidden className="ph-img h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-transparent to-transparent" />
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{ backgroundColor: `${accent}22` }}
      />

      <div className="ph-content container-fq relative">
        <nav className="ph-anim mb-6 flex items-center gap-2 text-sm text-ink-200/60">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <span>/</span>
          <span className="text-accent-300">{eyebrow}</span>
        </nav>

        <span className="ph-anim eyebrow">
          <span className="h-px w-8 bg-accent-400/70" />
          {eyebrow}
        </span>

        <KineticTitle
          as="h1"
          delay={0.35}
          className="display-title mt-5 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] text-white"
        >
          {title}
        </KineticTitle>

        {intro && (
          <p className="ph-anim mt-6 max-w-2xl text-lg leading-relaxed text-ink-100/80">{intro}</p>
        )}

        {tags && (
          <div className="ph-anim mt-8 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-white backdrop-blur-sm"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {children && <div className="ph-anim">{children}</div>}
      </div>
    </section>
  )
}
