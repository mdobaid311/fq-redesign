import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const words =
  'Powering the future of air, rail, port and industrial operations across Australia & New Zealand.'.split(
    ' ',
  )

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.25'],
  })

  return (
    <section ref={ref} className="relative bg-ink-950 py-28 sm:py-40">
      <div className="container-fq">
        <span className="eyebrow mb-8 inline-flex">
          <span className="h-px w-8 bg-accent-400/70" />
          Since 2001
        </span>
        <p className="display-title max-w-5xl text-3xl leading-[1.15] sm:text-5xl lg:text-[3.75rem]">
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return <Word key={i} progress={scrollYProgress} range={[start, end]} word={word} />
          })}
        </p>
        <div className="mt-12">
          <Link to="/about" className="btn-ghost">
            Our story
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Word({
  progress,
  range,
  word,
}: {
  progress: import('motion/react').MotionValue<number>
  range: [number, number]
  word: string
}) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const highlight = ['air,', 'rail,', 'port'].includes(word.toLowerCase())
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.28em] inline-block ${highlight ? 'text-gradient-accent' : 'text-white'}`}
    >
      {word}
    </motion.span>
  )
}
