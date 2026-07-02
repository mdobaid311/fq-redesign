import { clients } from '@/data/clients'
import { Marquee } from '@/components/ui/Marquee'
import { Reveal } from '@/components/ui/Reveal'

export function Clients() {
  return (
    <section className="border-y border-white/10 bg-ink-900/60 py-16">
      <div className="container-fq">
        <Reveal>
          <p className="text-center text-sm uppercase tracking-[0.3em] text-ink-200/60">
            Trusted by Australasia&apos;s busiest airports, rail networks &amp; terminals
          </p>
        </Reveal>
      </div>
      <div className="mt-10">
        <Marquee duration={40}>
          {clients.map((c) => (
            <div
              key={c.name}
              className="mx-4 flex h-16 w-40 shrink-0 items-center justify-center rounded-xl bg-white px-6"
            >
              <img
                src={c.logo}
                alt={c.name}
                className="max-h-10 w-auto max-w-[7rem] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
