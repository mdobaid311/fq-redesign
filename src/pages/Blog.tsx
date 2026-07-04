import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTASection } from '@/components/ui/CTASection'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'
import { news } from '@/data/content'

const posts = [
  ...news,
  {
    title: 'Electrifying Ground Support: The Business Case for eGSE',
    category: 'Insights',
    date: 'Feb 2025',
    image: '/images/tld-electric-tractor.png',
  },
  {
    title: 'Inside a Modern Rail Depot: Sanding, Wash & Protection',
    category: 'Rail',
    date: 'Jan 2025',
    image: '/images/Sand-Silo-Image.png',
  },
  {
    title: 'How Translifters Streamline Terminal Cargo Flow',
    category: 'Port',
    date: 'Dec 2024',
    image: '/images/Translifter-3.jpg',
  },
]

export default function Blog() {
  const [feature, ...rest] = posts

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Insights from the <span className="text-gradient-accent">freight frontline.</span>
          </>
        }
        intro="Stay up to date with the latest from Freightquip — from industry insights to real-world success stories driving smarter operations at every level."
        image="/images/Rail.jpg"
      />

      {/* Featured */}
      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group grid overflow-hidden rounded-3xl border border-white/10 bg-ink-950 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <img
                src={feature.image}
                alt={feature.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-medium text-accent-300 backdrop-blur">
                Featured · {feature.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="text-xs uppercase tracking-widest text-ink-300/60">{feature.date}</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                {feature.title}
              </h2>
              <p className="mt-4 text-ink-200/70">
                A closer look at how Freightquip and our OEM partners are delivering measurable
                improvements in safety, efficiency and sustainability for operators across
                Australasia.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-300">
                Read article <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Grid */}
      <section className="border-t border-white/10 bg-ink-950 py-24 sm:py-32">
        <div className="container-fq">
          <SectionHeading eyebrow="Latest articles" title="More from Freightquip." />
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <motion.article key={p.title} variants={revealItem}>
                <a
                  href="#"
                  className="group block overflow-hidden rounded-3xl border border-white/10 bg-ink-900 transition-all duration-500 hover:-translate-y-1 hover:border-accent-400/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-medium text-accent-300 backdrop-blur">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="text-xs uppercase tracking-widest text-ink-300/60">{p.date}</span>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                      {p.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-300">
                      Read more <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </motion.article>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CTASection />
    </>
  )
}
