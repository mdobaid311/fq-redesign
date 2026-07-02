import { SectorPage } from '@/components/sectors/SectorPage'
import { getSector } from '@/data/sectors'

export default function Port() {
  return <SectorPage sector={getSector('port')!} />
}
