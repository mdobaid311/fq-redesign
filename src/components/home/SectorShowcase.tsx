import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Plane, Train, Ship } from 'lucide-react'
import { sectors } from '@/data/sectors'
import { SectionHeading } from '@/components/ui/SectionHeading'

const icons = { air: Plane, rail: Train, port: Ship }

export function SectorShowcase() {
  const [active, setActive] = useState(0)

  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="container-fq relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Three sectors.
                <br />
                One standard of <span className="text-gradient-accent">reliability.</span>
              </>
            }
          />
          <p className="max-w-md text-ink-200/70">
            From airside to trackside to dockside, we supply robust equipment and support
            that keep freight moving efficiently and safely.
          </p>
        </div>

        {/* Expanding panels — desktop */}
        <div className="mt-14 hidden gap-4 lg:flex lg:h-[32rem]">
          {sectors.map((s, i) => {
            const Icon = icons[s.slug]
            const isActive = i === active
            return (
              <motion.div
                key={s.slug}
                onMouseEnter={() => setActive(i)}
                className="relative cursor-pointer overflow-hidden rounded-4xl"
                animate={{ flex: isActive ? 6 : 1.4 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={s.heroImage}
                  alt={s.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-700"
                  style={{
                    opacity: isActive ? 0.35 : 0,
                    background: `linear-gradient(to top, ${s.accent}, transparent)`,
                  }}
                />

                {/* Collapsed label */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div
                    className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/20 backdrop-blur-sm"
                    style={{ backgroundColor: `${s.accent}22` }}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {!isActive && (
                    <span className="font-display text-2xl font-bold text-white [writing-mode:vertical-rl] lg:[writing-mode:horizontal-tb]">
                      {s.name}
                    </span>
                  )}

                  <motion.div
                    animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                    transition={{ duration: 0.5, delay: isActive ? 0.15 : 0 }}
                  >
                    {isActive && (
                      <>
                        <span className="eyebrow">{s.eyebrow}</span>
                        <h3 className="mt-2 font-display text-4xl font-bold text-white">
                          {s.title}
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-100/80">
                          {s.intro}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/${s.slug}`}
                          className="btn-light mt-6 inline-flex"
                        >
                          Explore {s.name}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stacked cards — mobile / tablet */}
        <div className="mt-12 grid gap-5 sm:grid-cols-3 lg:hidden">
          {sectors.map((s) => {
            const Icon = icons[s.slug]
            return (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                className="group relative block h-80 overflow-hidden rounded-3xl"
              >
                <img
                  src={s.heroImage}
                  alt={s.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div
                    className="mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-white/20 backdrop-blur-sm"
                    style={{ backgroundColor: `${s.accent}22` }}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="eyebrow">{s.eyebrow}</span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">{s.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm text-accent-300">
                    Explore <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
