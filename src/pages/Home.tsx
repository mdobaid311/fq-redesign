import { Hero } from '@/components/home/Hero'
import { Clients } from '@/components/home/Clients'
import { Manifesto } from '@/components/home/Manifesto'
import { HorizontalSectors } from '@/components/home/HorizontalSectors'
import { Stats } from '@/components/home/Stats'
import { Commitment } from '@/components/home/Commitment'
import { Process } from '@/components/home/Process'
import { SupplierNetwork } from '@/components/home/SupplierNetwork'
import { News } from '@/components/home/News'
import { CTASection } from '@/components/ui/CTASection'
import { KineticStrip } from '@/components/ui/KineticStrip'

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <KineticStrip className="border-y border-white/5 bg-ink-950" />
      <Manifesto />
      <HorizontalSectors />
      <Stats />
      <Commitment />
      <Process />
      <SupplierNetwork />
      <News />
      <CTASection />
    </>
  )
}
