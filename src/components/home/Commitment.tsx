import { ShieldCheck, Workflow, Leaf, type LucideIcon } from 'lucide-react'
import { commitments } from '@/data/content'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { motion } from 'motion/react'

const iconMap: Record<string, LucideIcon> = { ShieldCheck, Workflow, Leaf }

export function Commitment() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ffc400, transparent 70%)' }}
      />
      <div className="container-fq relative">
        <SectionHeading
          align="center"
          eyebrow="Our commitment"
          title={
            <>
              Engineered equipment, <span className="text-gradient-accent">end-to-end.</span>
            </>
          }
          intro="We do more than supply equipment. We work alongside our customers to understand their operational pressures, compliance requirements and performance goals — then deliver solutions that last."
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {commitments.map((c) => {
            const Icon = iconMap[c.icon]
            return (
              <motion.div key={c.title} variants={revealItem} className="h-full">
                <TiltCard
                  intensity={6}
                  className="card-glass group relative h-full overflow-hidden rounded-3xl p-8 transition-colors duration-500 hover:border-accent-400/40"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-200/70">{c.body}</p>
                </TiltCard>
              </motion.div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
