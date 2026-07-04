import { process } from '@/data/content'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'
import { motion } from 'motion/react'

export function Process() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink-900 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="container-fq relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="How we work"
              title={
                <>
                  From spec to
                  <br />
                  <span className="text-gradient-accent">lifecycle support.</span>
                </>
              }
              intro="A partnership model that keeps your equipment — and your operation — performing for the long haul."
            />
          </div>

          <RevealGroup className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:col-span-8">
            {process.map((p) => (
              <motion.div
                key={p.step}
                variants={revealItem}
                className="group relative bg-ink-900 p-8 transition-colors duration-500 hover:bg-ink-800"
              >
                <span className="font-display text-5xl font-bold text-white/10 transition-colors duration-500 group-hover:text-accent-400/30">
                  {p.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-200/70">{p.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
