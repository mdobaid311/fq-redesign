import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { Reveal } from '@/components/ui/Reveal'
import { partners } from '@/data/partners'
import { clients } from '@/data/clients'

const filters = [
  { key: 'all', label: 'All partners' },
  { key: 'air', label: 'Air' },
  { key: 'rail', label: 'Rail' },
  { key: 'port', label: 'Port' },
] as const

export default function OEMPartners() {
  const [filter, setFilter] = useState<(typeof filters)[number]['key']>('all')
  const shown =
    filter === 'all' ? partners : partners.filter((p) => p.sector.includes(filter as any))

  return (
    <>
      <PageHero
        eyebrow="OEM Partners"
        title={
          <>
            Our global <span className="text-gradient-accent">supplier network.</span>
          </>
        }
        intro="Freightquip partners with a global network of leading manufacturers to bring world-class solutions to the Air, Rail and Port industries. Backed by trusted expertise and proven performance, our supplier relationships ensure quality you can rely on."
        image="/images/FreightQuip_041_WEB.jpg"
      />

      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our OEM partners"
              title="Only the equipment we trust."
              intro="We carefully select OEMs to partner with, so we only provide exceptionally high-quality, safe and reliable freight-handling equipment to our customers."
            />
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    filter === f.key
                      ? 'border-accent-400 bg-accent-400 text-ink-950'
                      : 'border-white/15 text-ink-100/80 hover:border-accent-400/60 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {shown.map((p) => (
                <motion.div
                  key={p.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/90 px-6 transition-colors duration-500 hover:border-accent-400/50"
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-14 w-auto max-w-[9rem] object-contain"
                    loading="lazy"
                  />
                  <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
                    {p.name}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-t border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            align="center"
            eyebrow="Our clients"
            title="Trusted by industry leaders."
            intro="For over two decades we have supported some of Australasia's busiest airports, rail networks and container terminals with customised equipment solutions."
          />
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {clients.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.04}>
                <div className="flex h-24 items-center justify-center rounded-2xl bg-white px-6">
                  <img
                    src={c.logo}
                    alt={c.name}
                    className="max-h-12 w-auto max-w-[8rem] object-contain"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
