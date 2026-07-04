import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Target } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { Counter } from '@/components/ui/Counter'
import { Reveal, RevealGroup, revealItem } from '@/components/ui/Reveal'
import { leadership, divisions } from '@/data/team'
import { subsidiaries, stats } from '@/data/content'

const timeline = [
  {
    year: '2001',
    title: 'A Vision Takes Flight',
    body: 'Freightquip is founded with a clear purpose: to lift the standard of freight-handling equipment and provide industries with practical, long-lasting solutions.',
  },
  {
    year: '2000s',
    title: 'Building a Reputation in Aviation',
    body: 'We consolidate our technical capability and sector understanding — navigating stringent rail certification, securing early sales with major customers and refining equipment for local demands.',
  },
  {
    year: '2020',
    title: 'A Changing Landscape',
    body: 'COVID-19 grounds global aviation. While some retreated, we took a longer view — applying our aviation experience to rail and port sectors that needed the same reliability and support.',
  },
  {
    year: 'Today',
    title: 'From Specialists to Industry-Wide Experts',
    body: 'Freightquip operates across three core sectors — Aviation, Rail, and Ports & Terminals — with practical, high-performance equipment backed by responsive local support.',
  },
  {
    year: 'Next',
    title: 'Built for a Broader Future',
    body: 'From airside to trackside to dockside, we supply robust equipment and support that help keep freight moving efficiently and safely across the full freight-handling landscape.',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Reliable equipment.
            <br />
            <span className="text-gradient-accent">Proven performance.</span>
          </>
        }
        intro="For over 20 years, Freightquip has been a trusted supplier of specialist freight-handling equipment for the aviation, rail and port sectors across Australia and New Zealand — working closely with global OEMs to deliver systems that meet local compliance and operational demands."
        image="/images/FreightQuip_015_WEB-2.jpg"
      />

      {/* Intro statement */}
      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq grid gap-14 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Who we are"
            title="Built on experience. Backed by engineering."
          />
          <div className="space-y-6 text-lg leading-relaxed text-ink-200/80">
            <Reveal>
              <p>
                From electric ground support equipment to railway depot systems and container
                handling technology, our focus is on providing durable, fit-for-purpose
                equipment that keeps critical freight infrastructure running.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                We are more than an equipment provider — we are partners in progress, working
                alongside businesses to future-proof operations, optimise efficiency and
                deliver solutions that matter.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden border-y border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="container-fq relative">
          <SectionHeading eyebrow="Our journey" title="Two decades in motion." />
          <div className="mt-16 grid gap-10 lg:grid-cols-5">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08}>
                <div className="relative h-full border-t border-white/15 pt-6">
                  <span
                    className="absolute -top-2 left-0 h-3 w-3 rounded-full"
                    style={{ backgroundColor: '#ffc400' }}
                  />
                  <span className="font-display text-2xl font-bold text-accent-300">{t.year}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-200/70">{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-900 py-20">
        <div className="container-fq grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <div className="text-center lg:text-left">
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="font-display text-5xl font-bold text-white sm:text-6xl"
                />
                <p className="mt-3 text-sm text-ink-200/70">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="bg-ink-950 py-24 sm:py-32">
        <div className="container-fq grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Compass,
              label: 'Vision',
              body: 'To shape the future of freight movement in Australia and New Zealand by delivering the equipment, expertise and long-term support that keep supply chains running — safely, efficiently and sustainably across air, rail and port networks.',
            },
            {
              icon: Target,
              label: 'Mission',
              body: 'To bridge the gap between global equipment innovation and local freight realities — delivering systems that not only meet spec, but solve problems. We help operators move faster, cleaner and safer through equipment that is technically matched and locally supported.',
            },
          ].map((v) => (
            <Reveal key={v.label}>
              <div className="card-glass h-full p-10">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-400/30 bg-accent-400/10 text-accent-300">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-white">{v.label}</h3>
                <p className="mt-4 leading-relaxed text-ink-200/80">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-white/10 bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            eyebrow="Our team"
            title="Meet the experts behind Freightquip."
            intro="Our greatest asset is our people — a team of problem-solvers, industry experts and trusted partners united by one mission: to keep your operations running smarter, faster and stronger."
          />

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-3">
            {leadership.map((m) => (
              <TeamCard key={m.name} name={m.name} role={m.role} photo={m.photo} large />
            ))}
          </RevealGroup>

          <div className="mt-16 space-y-14">
            {divisions.map((d) => (
              <div key={d.title}>
                <Reveal>
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                    <h3 className="font-display text-xl font-semibold text-white">{d.title}</h3>
                    <span className="text-sm text-ink-200/60">{d.blurb}</span>
                  </div>
                </Reveal>
                <RevealGroup className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {d.members.map((m) => (
                    <TeamCard key={m.name} name={m.name} role={m.role} photo={m.photo} />
                  ))}
                </RevealGroup>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidiaries */}
      <section className="bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading
            eyebrow="Our business units"
            title={
              <>
                Specialist units, <span className="text-gradient-accent">broader capability.</span>
              </>
            }
            intro="Freightquip proudly operates two specialist business units, each focused on delivering tailored solutions for evolving industry needs."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {subsidiaries.map((s) => (
              <Reveal key={s.name}>
                <div className="card-glass flex h-full flex-col p-10">
                  <div className="flex h-16 items-center">
                    <img src={s.logo} alt={s.name} loading="lazy" decoding="async" className="max-h-12 w-auto max-w-[12rem] object-contain brightness-0 invert" />
                  </div>
                  <p className="mt-6 flex-1 leading-relaxed text-ink-200/80">{s.blurb}</p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent-300"
                  >
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </Link>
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

function TeamCard({
  name,
  role,
  photo,
  large = false,
}: {
  name: string
  role: string
  photo: string
  large?: boolean
}) {
  return (
    <motion.div
      variants={revealItem}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-ink-950"
    >
      <div className={`relative overflow-hidden bg-ink-800 ${large ? 'aspect-[4/5]' : 'aspect-square'}`}>
        <img
          src={photo}
          alt={name}
          className="h-full w-full object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="p-5">
        <h4 className="font-display text-base font-semibold text-white">{name}</h4>
        <p className="mt-1 text-sm text-accent-300/80">{role}</p>
      </div>
    </motion.div>
  )
}
