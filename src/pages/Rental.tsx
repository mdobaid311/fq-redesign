import { ArrowUpRight, Recycle, Wallet, CalendarClock, BadgeCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'

const options = [
  { icon: CalendarClock, title: 'Short & Long-Term Rental', body: 'Flexible rental terms to cover peak demand, projects and fleet gaps — without the capital outlay.' },
  { icon: BadgeCheck, title: 'Certified Used Equipment', body: 'Quality-checked, serviced used equipment from trusted OEMs, ready for operational duty.' },
  { icon: Wallet, title: 'Cost-Effective Solutions', body: 'Preserve capital and match spend to need with rental and pre-owned options.' },
  { icon: Recycle, title: 'Sustainable Choice', body: 'Extending equipment life supports circular, lower-impact operations.' },
]

export default function Rental() {
  return (
    <>
      <PageHero
        eyebrow="Rental & Used"
        title={
          <>
            Rental &amp; used equipment <span className="text-gradient-accent">solutions.</span>
          </>
        }
        intro="Flexible access to the equipment you need, when you need it. Freightquip is expanding its rental and certified pre-owned range across Air, Rail and Port."
        image="/images/Translifter-Brochure-Freightquip.jpeg"
      />

      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            align="center"
            eyebrow="Flexible ownership"
            title="Reliable equipment, on your terms."
            intro="Whether you need to bridge a fleet gap, run a project or manage capital, our rental and used equipment solutions give you dependable kit backed by the same expert support."
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {options.map((o) => (
              <motion.div key={o.title} variants={revealItem} className="card-glass p-8">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-300">
                  <o.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{o.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Coming soon banner */}
      <section className="border-t border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-ink-800 to-ink-950 px-8 py-16 text-center sm:py-24">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow justify-center">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
                </span>
                Expanding soon
              </span>
              <h2 className="display-title mt-6 text-3xl text-white sm:text-5xl">
                Our rental catalogue is growing.
              </h2>
              <p className="mt-5 text-lg text-ink-200/80">
                Talk to our team today about current rental and used equipment availability
                across the Air, Rail and Port sectors.
              </p>
              <a href="mailto:enquiries@freightquip.com" className="btn-ember mt-8 inline-flex">
                Enquire about availability
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
