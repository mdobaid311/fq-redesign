import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Linkedin, Check, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/data/site'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sector, setSector] = useState('Air')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s keep your <span className="text-gradient-accent">operation moving.</span>
          </>
        }
        intro="Reliable equipment. Proven support. Reach out to our Australian-based team and we'll help you find the right solution."
        image="/images/Port.jpg"
      />

      <section className="bg-ink-900 py-24 sm:py-32">
        <div className="container-fq grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Info */}
          <div className="lg:col-span-2">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-8 bg-accent-400/70" />
                Get in touch
              </span>
              <h2 className="display-title mt-5 text-3xl text-white sm:text-4xl">
                We&apos;re here to help.
              </h2>
              <p className="mt-4 leading-relaxed text-ink-200/70">
                From specification and installation to servicing, training and spare parts —
                talk to the Freightquip team.
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              <InfoCard icon={Phone} label="Phone" value={site.contact.phone} href={site.contact.phoneHref} />
              {site.contact.emails.map((e) => (
                <InfoCard
                  key={e.value}
                  icon={Mail}
                  label={e.label}
                  value={e.value}
                  href={`mailto:${e.value}`}
                />
              ))}
              <InfoCard
                icon={MapPin}
                label="Head office"
                value={site.contact.address.lines.join(', ')}
              />
              <InfoCard
                icon={Linkedin}
                label="LinkedIn"
                value="Follow Freightquip"
                href={site.contact.linkedin}
                external
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card-glass relative overflow-hidden p-8 sm:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                >
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-signal-500/20 text-signal-400">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    Thanks — message received.
                  </h3>
                  <p className="mt-3 max-w-sm text-ink-200/70">
                    A member of the Freightquip team will be in touch shortly. For urgent
                    enquiries, call {site.contact.phone}.
                  </p>
                  <button onClick={() => setSent(false)} className="btn-ghost mt-8">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" required />
                    <Field label="Company" name="company" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Email" name="email" type="email" required />
                    <Field label="Phone" name="phone" type="tel" />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-ink-100/80">
                      Sector of interest
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Air', 'Rail', 'Port', 'Spare Parts', 'Other'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSector(s)}
                          className={`rounded-full border px-4 py-2 text-sm transition-all ${
                            sector === s
                              ? 'border-accent-400 bg-accent-400 text-ink-950'
                              : 'border-white/15 text-ink-100/80 hover:border-accent-400/60'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-100/80">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full resize-none rounded-2xl border border-white/10 bg-ink-950/60 px-4 py-3 text-white placeholder-ink-300/40 outline-none transition-colors focus:border-accent-400"
                      placeholder="Tell us about your equipment needs…"
                    />
                  </div>

                  <button type="submit" className="btn-ember w-full text-base">
                    Send message
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-xs text-ink-300/50">
                    This site is protected by reCAPTCHA and the Google Privacy Policy and Terms
                    of Service apply.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-ink-950 pb-24">
        <div className="container-fq">
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <iframe
              title="Freightquip head office"
              src="https://www.google.com/maps?q=1%20International%20Drive%20Westmeadows%20VIC%203049&output=embed"
              className="h-[26rem] w-full grayscale-[0.3]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: typeof Phone
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-accent-400/40">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-400/10 text-accent-300">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-widest text-ink-300/60">{label}</span>
        <span className="mt-1 block text-sm font-medium text-white">{value}</span>
      </span>
    </div>
  )
  if (!href) return inner
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="block"
    >
      {inner}
    </a>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-ink-100/80">
        {label}
        {required && <span className="text-ember-400"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-white/10 bg-ink-950/60 px-4 py-3 text-white placeholder-ink-300/40 outline-none transition-colors focus:border-accent-400"
      />
    </div>
  )
}
