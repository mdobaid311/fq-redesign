import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '@/data/site'
import { Reveal } from './Reveal'
import { Magnetic } from './Magnetic'

export function CTASection({
  title = 'We deliver smart freight solutions to keep your business moving.',
  subtitle = "Talk to our Australian-based team about the right equipment for your operation — from specification to servicing and spare parts.",
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="container-fq relative">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-8 py-16 sm:px-16 sm:py-24">
          {/* Decorative */}
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
          <motion.div
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, #39b54a, transparent 70%)' }}
          />

          <div className="relative max-w-3xl">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-8 bg-accent-400/70" />
                Let&apos;s talk
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-title mt-6 text-4xl text-white sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200/80">
                {subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.25} className="inline-block">
                  <Link to="/contact" className="btn-ember text-base">
                    Contact Us
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.25} className="inline-block">
                  <a href={site.contact.phoneHref} className="btn-ghost text-base">
                    <Phone className="h-4 w-4" />
                    {site.contact.phone}
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
