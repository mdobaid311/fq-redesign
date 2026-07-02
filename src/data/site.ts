export const site = {
  name: 'Freightquip',
  tagline: 'Unstoppable Equipment. Unrivalled Performance.',
  founded: 2001,
  logo: '/images/freightquip_logo_stacked.svg',
  mark: '/images/Group-78.svg',
  description:
    'Specialist freight-handling equipment solutions for the Air, Rail and Port sectors across Australia & New Zealand.',
  contact: {
    phone: '+613 9344 1370',
    phoneHref: 'tel:+61393441370',
    emails: [
      { label: 'General enquiries', value: 'enquiries@freightquip.com' },
      { label: 'Spare parts', value: 'parts@freightquip.com' },
      { label: 'Marketing', value: 'marketing@freightquip.com' },
    ],
    address: {
      lines: ['Unit 32', '1 International Drive', 'Westmeadows VIC 3049', 'Australia'],
    },
    linkedin: 'https://www.linkedin.com/company/freightquip/',
  },
} as const

export type NavChild = { label: string; to: string; blurb?: string }
export type NavItem = { label: string; to: string; children?: NavChild[] }

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'OEM Partners', to: '/oem-partners' },
  {
    label: 'Air',
    to: '/air',
    children: [
      { label: 'Fixed Airport PCA & Ground Power', to: '/air', blurb: 'Pre-conditioned air & 400Hz ground power' },
      { label: 'Baggage Loading Assistance', to: '/air', blurb: 'Ergonomic loading & belt systems' },
      { label: 'Mobile Ground Support Equipment', to: '/air', blurb: 'Tractors, loaders, GPUs & ASUs' },
      { label: 'Regional MRO & GSE Accessories', to: '/air', blurb: 'Maintenance, repair & overhaul kit' },
      { label: 'GSE Chargers', to: '/air', blurb: 'Fast, smart electric GSE charging' },
    ],
  },
  {
    label: 'Rail',
    to: '/rail',
    children: [
      { label: 'Depot Equipment', to: '/rail', blurb: 'Sanding, wash & depot protection' },
      { label: 'Rail Maintenance Equipment', to: '/rail', blurb: 'Lathes, drop tables & lifting jacks' },
      { label: 'Railcar Shunters & Shunt Vehicles', to: '/rail', blurb: 'Diesel & electric shunting power' },
    ],
  },
  {
    label: 'Port',
    to: '/port',
    children: [
      { label: 'Terminal Handling Solutions', to: '/port', blurb: 'Translifters, cassettes & trailers' },
      { label: 'Powered Material Handling', to: '/port', blurb: 'Towlifters & straddle carriers' },
      { label: 'Energy & Automation', to: '/port', blurb: 'AGVs & automated handling' },
      { label: 'Remote-Controlled Twistlocks', to: '/port', blurb: 'Safer, faster container securing' },
      { label: 'Container & Reefer Solutions', to: '/port', blurb: 'Powered by ContainerMax' },
      { label: 'Smart Technology Solutions', to: '/port', blurb: 'Powered by Smartquip' },
    ],
  },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export const secondaryNav: NavItem[] = [
  { label: 'Spare Parts', to: '/spare-parts' },
  { label: 'Rental & Used', to: '/rental-and-used' },
  { label: 'Blog', to: '/blog' },
]
