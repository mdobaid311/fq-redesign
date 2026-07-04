import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'motion/react'
import type { Sector } from '@/data/sectors'
import { partners } from '@/data/partners'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { Reveal, RevealGroup, revealItem } from '@/components/ui/Reveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { EquipmentSpotlight } from './EquipmentSpotlight'

export function SectorPage({ sector }: { sector: Sector }) {
  const oem = partners.filter((p) => p.sector.includes(sector.slug))

  return (
    <>
      <PageHero
        eyebrow={sector.name}
        title={sector.title}
        intro={sector.intro}
        image={sector.heroImage}
        accent={sector.accent}
        tags={sector.tags}
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/contact" className="btn-ember">
            Enquire about {sector.name}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href="#products" className="btn-ghost">
            Browse products
          </a>
        </div>
      </PageHero>

      {/* Categories */}
      <section className="relative bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            eyebrow="Product categories"
            title={
              <>
                Everything for the <span className="text-gradient-accent">{sector.name.toLowerCase()}</span> operation.
              </>
            }
          />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sector.categories.map((c, i) => (
              <motion.div
                key={c.title}
                variants={revealItem}
                className="card-glass group relative overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent-400/40"
              >
                <span
                  className="font-display text-4xl font-bold"
                  style={{ color: `${sector.accent}55` }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-200/70">{c.description}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Flagship spotlight — pinned scroll story */}
      <EquipmentSpotlight sector={sector} />

      {/* Products */}
      <section id="products" className="scroll-mt-24 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Our products" title="Proven equipment, built to perform." />
            <p className="max-w-sm text-sm text-ink-200/60">
              A selection of the {sector.name.toLowerCase()} equipment we supply. Talk to us for the
              full range and specifications.
            </p>
          </div>

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sector.products.map((p) => (
              <motion.div key={p.name} variants={revealItem} className="h-full">
                <TiltCard intensity={7} className="group h-full rounded-3xl">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900 transition-colors duration-500 hover:border-accent-400/40">
                    <div className="relative aspect-[4/3] overflow-hidden bg-white">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{p.blurb}</p>
                      <Link
                        to="/contact"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      >
                        Enquire <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* OEM partners for sector */}
      {oem.length > 0 && (
        <section className="border-t border-white/10 bg-ink-900 py-20">
          <div className="container-fq">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <Reveal>
                  <span className="eyebrow">Trusted OEM partners</span>
                </Reveal>
                <Reveal delay={0.05}>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    Equipment from the world&apos;s leading {sector.name.toLowerCase()} manufacturers.
                  </h3>
                </Reveal>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:max-w-2xl">
                {oem.map((p) => (
                  <div
                    key={p.name}
                    className="flex h-20 items-center justify-center rounded-2xl bg-white/90 px-6"
                  >
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="max-h-10 w-auto max-w-[8rem] object-contain"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Support strip */}
      <section className="bg-ink-950 py-20">
        <div className="container-fq">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              'OEM-trained local technicians',
              'Spare parts & lifecycle support',
              'Compliant, traceable equipment',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-signal-500/20 text-signal-400">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to equip your ${sector.name.toLowerCase()} operation?`}
        subtitle={`Talk to our specialists about the right ${sector.name.toLowerCase()} equipment, spare parts and lifecycle support for your team.`}
      />
    </>
  )
}
