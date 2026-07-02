import { SectorPage } from '@/components/sectors/SectorPage'
import { getSector } from '@/data/sectors'

export default function Rail() {
  return <SectorPage sector={getSector('rail')!} />
}
