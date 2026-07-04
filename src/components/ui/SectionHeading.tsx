import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'
import { KineticTitle } from './KineticTitle'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
  light = false,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  className?: string
  light?: boolean
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-8 bg-accent-400/70" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <KineticTitle
        as="h2"
        className={cn(
          'display-title mt-5 text-4xl sm:text-5xl lg:text-[3.4rem]',
          light ? 'text-ink-900' : 'text-white',
        )}
      >
        {title}
      </KineticTitle>
      {intro && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mt-6 text-lg leading-relaxed',
              light ? 'text-ink-500' : 'text-ink-200/80',
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  )
}
