import { ArrowUpRight, Rocket, HeartHandshake, GraduationCap, Globe2 } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { Reveal, RevealGroup, revealItem } from '@/components/ui/Reveal'
import { site } from '@/data/site'

const values = [
  { icon: Rocket, title: 'Innovation', body: 'We anticipate industry shifts and drive them — designing solutions that move the sector forward.' },
  { icon: HeartHandshake, title: 'Partnership', body: 'We work alongside our customers and each other as problem-solvers and trusted partners.' },
  { icon: GraduationCap, title: 'Growth', body: 'OEM-trained expertise and continuous development across engineering, operations and support.' },
  { icon: Globe2, title: 'Impact', body: 'Sustainable, efficient equipment that keeps critical freight infrastructure moving.' },
]

const roles = [
  { title: 'Field Service Technician — GSE', location: 'Melbourne, VIC', type: 'Full-time', division: 'Air' },
  { title: 'Rail Equipment Sales Specialist', location: 'Melbourne, VIC', type: 'Full-time', division: 'Rail' },
  { title: 'Spare Parts Coordinator', location: 'Westmeadows, VIC', type: 'Full-time', division: 'Operations' },
  { title: 'Port Solutions Engineer', location: 'Australia (Remote/Hybrid)', type: 'Full-time', division: 'Port' },
]

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Join a leading force in <span className="text-gradient-accent">transport innovation.</span>
          </>
        }
        intro="At Freightquip, we design and deliver advanced freight-handling solutions across the Air, Rail and Port sectors — helping shape the future of sustainable and efficient logistics."
        image="/images/FreightQuip_041_WEB.jpg"
      />

      {/* Working with us */}
      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq grid gap-14 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Working with us"
            title={
              <>
                Grow with a company that&apos;s <span className="text-gradient-accent">moving the world forward.</span>
              </>
            }
          />
          <div className="self-center text-lg leading-relaxed text-ink-200/80">
            <Reveal>
              <p>
                If you&apos;re passionate about innovation, problem-solving and making a
                difference, explore career opportunities with Freightquip. Our people are our
                greatest asset — a team of specialists in engineering, operations, sales and
                technical support dedicated to the highest standard of service.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading align="center" eyebrow="Why Freightquip" title="What drives our team." />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <motion.div key={v.title} variants={revealItem} className="card-glass p-8">
                <div className="grid h-13 w-13 place-items-center rounded-2xl border border-accent-400/30 bg-accent-400/10 p-3 text-accent-300">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-200/70">{v.body}</p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading eyebrow="Open positions" title="Current opportunities." />
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {roles.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.05}>
                <a
                  href={`mailto:enquiries@freightquip.com?subject=Application: ${encodeURIComponent(r.title)}`}
                  className="group flex flex-col gap-3 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-accent-300">
                      {r.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-200/60">
                      {r.location} · {r.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink-100/80">
                      {r.division}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-300">
                      Apply <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-200/60">
            Don&apos;t see the right role? Send your CV to{' '}
            <a href="mailto:enquiries@freightquip.com" className="text-accent-300 link-underline">
              enquiries@freightquip.com
            </a>{' '}
            — we&apos;re always keen to meet great people.
          </p>
        </div>
      </section>

      <CTASection
        title="Ready to build the future of freight with us?"
        subtitle={`Send your details to our team and start a conversation. Call ${site.contact.phone} or email us anytime.`}
      />
    </>
  )
}
