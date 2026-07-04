import { Link } from 'react-router-dom'
import { Linkedin, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { nav, secondaryNav, site } from '@/data/site'
import { Logo } from '@/components/ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ffc400 0%, transparent 70%)' }}
      />

      <div className="container-fq relative py-16 sm:py-20">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <h2 className="display-title max-w-2xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Reliable equipment.
            <br />
            <span className="text-gradient-accent">Proven support.</span>
          </h2>
          <Link to="/contact" className="btn-primary text-base">
            Get in touch today
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Columns */}
        <div className="grid gap-12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-200/70">
              {site.description} Since {site.founded}, keeping freight moving safely,
              efficiently and sustainably.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <img
                src="/images/Group-72.svg"
                alt="Accreditation"
                className="h-12 w-auto opacity-80"
                loading="lazy"
              />
              <img
                src="/images/iso-1.jpg"
                alt="ISO certified"
                className="h-12 w-auto rounded-md opacity-90"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-300">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[...nav, ...secondaryNav].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-ink-100/75 transition-colors hover:text-white link-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-300">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-3 text-ink-100/80 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-accent-400" />
                  {site.contact.phone}
                </a>
              </li>
              {site.contact.emails.map((e) => (
                <li key={e.value}>
                  <a
                    href={`mailto:${e.value}`}
                    className="flex items-center gap-3 text-ink-100/80 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-accent-400" />
                    <span>
                      {e.value}
                      <span className="ml-2 text-xs text-ink-300/60">{e.label}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3 text-ink-100/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <address className="not-italic leading-relaxed">
                  {site.contact.address.lines.join(', ')}
                </address>
              </li>
            </ul>

            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent-400 hover:text-accent-300"
              aria-label="Freightquip on LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-300/70 sm:flex-row">
          <p>© {year} Freightquip. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link to="/contact" className="hover:text-white">Modern Slavery Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
