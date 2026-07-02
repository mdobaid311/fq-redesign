export type Partner = {
  name: string
  logo: string
  sector: ('air' | 'rail' | 'port')[]
}

// OEM manufacturer partners — logos supplied as SVG
export const partners: Partner[] = [
  { name: 'TLD', logo: '/images/01-TLD-2.svg', sector: ['air'] },
  { name: 'SAS', logo: '/images/02-SAS-2.svg', sector: ['air'] },
  { name: 'Turntime', logo: '/images/03-Turntime.svg', sector: ['air'] },
  { name: 'AERO Specialties', logo: '/images/05-Aero.svg', sector: ['air'] },
  { name: 'Zephir', logo: '/images/06-Zephir.svg', sector: ['rail'] },
  { name: 'Trackmobile', logo: '/images/07-Trackmobile.svg', sector: ['rail'] },
  { name: 'Danobat', logo: '/images/08-Danobat.svg', sector: ['rail'] },
  { name: 'Emanuel', logo: '/images/09-Emanuel.svg', sector: ['rail'] },
  { name: 'Whiting', logo: '/images/10-Whiting.svg', sector: ['rail'] },
  { name: 'Handling Specialty', logo: '/images/11-Handling-specialty.svg', sector: ['rail', 'port'] },
  { name: 'First Class Safety Control', logo: '/images/12-Firstclass-safety-control.svg', sector: ['rail'] },
  { name: 'Airrail', logo: '/images/13-Airrail.svg', sector: ['air'] },
  { name: 'Morello', logo: '/images/14-Morello.svg', sector: ['port'] },
  { name: 'Network', logo: '/images/15-Network.svg', sector: ['port'] },
  { name: 'Novatech', logo: '/images/16-Novatech.svg', sector: ['port'] },
  { name: 'Liftec', logo: '/images/17-Liftec.svg', sector: ['port'] },
  { name: 'LOX', logo: '/images/18-LOX.svg', sector: ['air'] },
  { name: 'VISY', logo: '/images/19-VISY-2.svg', sector: ['port'] },
  { name: 'Unit 45', logo: '/images/20-unit45.svg', sector: ['port'] },
  { name: 'ContainerMax', logo: '/images/22-containermax-2.svg', sector: ['port'] },
]
