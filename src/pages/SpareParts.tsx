import { Link } from 'react-router-dom'
import { ArrowUpRight, PackageSearch, Timer, ShieldCheck, Wrench } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'

const benefits = [
  { icon: PackageSearch, title: 'Genuine OEM Parts', body: 'Authentic spare parts sourced directly from our manufacturer partners across Air, Rail and Port equipment.' },
  { icon: Timer, title: 'Fast Turnaround', body: 'Local stock and responsive ordering to minimise downtime and keep your fleet operational.' },
  { icon: ShieldCheck, title: 'Traceable & Compliant', body: 'Parts that meet original specifications and regulatory requirements — tested and traceable.' },
  { icon: Wrench, title: 'Expert Support', body: 'OEM-trained technicians help identify the right part and support fitment and servicing.' },
]

const sectors = [
  { name: 'Air', desc: 'GSE consumables, GPU components, tractor & loader parts.', image: '/images/Air.jpg', to: '/air' },
  { name: 'Rail', desc: 'Depot systems, lifting jacks, lathe and shunter spares.', image: '/images/Rail.jpg', to: '/rail' },
  { name: 'Port', desc: 'Translifter, trailer, AGV and reefer components.', image: '/images/Port.jpg', to: '/port' },
]

export default function SpareParts() {
  return (
    <>
      <PageHero
        eyebrow="Spare Parts"
        title={
          <>
            Keep it running with <span className="text-gradient-accent">genuine parts.</span>
          </>
        }
        intro="Air, Rail & Port equipment spare parts — genuine, traceable and backed by expert support to reduce downtime and extend equipment life."
        image="/images/FreightQuip_015_WEB-2.jpg"
      >
        <div className="mt-10">
          <a href="mailto:parts@freightquip.com" className="btn-ember">
            Request a part
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </PageHero>

      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            align="center"
            eyebrow="Why source parts from us"
            title="Minimise downtime. Maximise lifespan."
          />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <motion.div key={b.title} variants={revealItem} className="card-glass p-8">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-300">
                  <b.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{b.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading eyebrow="Parts by sector" title="Spares for every operation." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {sectors.map((s) => (
              <Link
                key={s.name}
                to={s.to}
                className="group relative block h-72 overflow-hidden rounded-3xl"
              >
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-7">
                  <h3 className="font-display text-2xl font-bold text-white">{s.name}</h3>
                  <p className="mt-2 text-sm text-ink-100/80">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need a specific part? We'll track it down."
        subtitle="Email parts@freightquip.com with your equipment details and our team will source the genuine part you need."
      />
    </>
  )
}
