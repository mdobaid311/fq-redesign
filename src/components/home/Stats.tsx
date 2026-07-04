import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { stats, differentiators } from '@/data/content'
import { Counter } from '@/components/ui/Counter'
import { Reveal, RevealGroup, revealItem } from '@/components/ui/Reveal'
import { motion } from 'motion/react'

export function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-900 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-40"
        style={{
          backgroundImage: 'url(/images/FreightQuip_041_WEB.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage: 'linear-gradient(to left, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to left, black, transparent)',
        }}
      />
      <div className="container-fq relative">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-8 bg-accent-400/70" />
                What makes us different
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-title mt-5 text-4xl text-white sm:text-5xl">
                Over 25 years of trusted equipment solutions
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink-200/80">
                Since 2001, Freightquip has led the way in delivering specialist
                freight-handling equipment across aviation, rail and port operations —
                engineered for safe, continuous and compliant infrastructure across
                Australia and New Zealand.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6">
              {differentiators.map((d, i) => (
                <Reveal key={d.title} delay={0.1 + i * 0.08}>
                  <div className="border-l-2 border-accent-400/50 pl-5">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{d.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <Link to="/about" className="btn-primary mt-10 inline-flex">
                About Freightquip
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="grid grid-cols-2 gap-5 self-center">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={revealItem}
                className="card-glass group relative flex flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:border-accent-400/40"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-400/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="font-display text-5xl font-bold text-white sm:text-6xl"
                />
                <p className="mt-4 text-sm leading-snug text-ink-200/70">{s.label}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
