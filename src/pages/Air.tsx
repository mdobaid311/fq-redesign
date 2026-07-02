import { SectorPage } from '@/components/sectors/SectorPage'
import { getSector } from '@/data/sectors'

export default function Air() {
  return <SectorPage sector={getSector('air')!} />
}
