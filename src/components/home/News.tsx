import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { news } from '@/data/content'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealGroup, revealItem } from '@/components/ui/Reveal'
import { motion } from 'motion/react'

export function News() {
  return (
    <section className="bg-ink-950 py-24 sm:py-32">
      <div className="container-fq">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Latest news"
            title={
              <>
                Driving smarter operations
                <br />
                at every level.
              </>
            }
          />
          <Link to="/blog" className="btn-ghost shrink-0">
            View all news
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <motion.article key={n.title} variants={revealItem}>
              <Link
                to="/blog"
                className="group block overflow-hidden rounded-3xl border border-white/10 bg-ink-900 transition-all duration-500 hover:-translate-y-1 hover:border-accent-400/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={n.image}
                    alt={n.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-medium text-accent-300 backdrop-blur">
                    {n.category}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-xs uppercase tracking-widest text-ink-300/60">
                    {n.date}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                    {n.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-300">
                    Read more <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
