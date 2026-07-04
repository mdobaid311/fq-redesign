import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { partners } from '@/data/partners'
import { Marquee } from '@/components/ui/Marquee'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function SupplierNetwork() {
  const half = Math.ceil(partners.length / 2)
  const rowA = partners.slice(0, half)
  const rowB = partners.slice(half)

  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="container-fq relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Supplier network"
            title={
              <>
                Global manufacturers,
                <br />
                <span className="text-gradient-accent">world-class solutions.</span>
              </>
            }
          />
          <div className="max-w-md">
            <p className="text-ink-200/70">
              Freightquip partners with a global network of leading OEMs to bring proven,
              high-quality equipment to the Air, Rail and Port industries — carefully
              selected for safety, reliability and support.
            </p>
            <Reveal delay={0.1}>
              <Link to="/oem-partners" className="btn-ghost mt-6 inline-flex">
                View OEM Partners
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-5">
        <Marquee duration={46}>
          {rowA.map((p) => (
            <LogoChip key={p.name} src={p.logo} name={p.name} />
          ))}
        </Marquee>
        <Marquee duration={52} reverse>
          {rowB.map((p) => (
            <LogoChip key={p.name} src={p.logo} name={p.name} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}

function LogoChip({ src, name }: { src: string; name: string }) {
  return (
    <div className="mx-3 flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/90 px-8 transition-colors duration-500 hover:border-accent-400/50">
      <img src={src} alt={name} className="max-h-12 w-auto max-w-[9rem] object-contain" loading="lazy" />
    </div>
  )
}
