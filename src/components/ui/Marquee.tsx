import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
  pauseOnHover = true,
}: {
  children: ReactNode
  reverse?: boolean
  duration?: number
  className?: string
  pauseOnHover?: boolean
}) {
  return (
    <div className={cn('group relative flex overflow-hidden mask-fade-x', className)}>
      <div
        className={cn(
          'flex shrink-0 items-center',
          reverse ? 'animate-marquee-rev' : 'animate-marquee',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}
