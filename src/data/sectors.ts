export type Product = {
  name: string
  blurb: string
  image: string
}

export type Category = {
  title: string
  description: string
}

export type SpotlightCallout = {
  title: string
  body: string
}

export type Spotlight = {
  name: string
  oem: string
  tagline: string
  image: string
  callouts: SpotlightCallout[]
}

export type Sector = {
  slug: 'air' | 'rail' | 'port'
  eyebrow: string
  name: string
  title: string
  heroImage: string
  bgImage: string
  accent: string // hex for dynamic accents
  intro: string
  tags: string[]
  categories: Category[]
  spotlight: Spotlight
  products: Product[]
}

export const sectors: Sector[] = [
  {
    slug: 'air',
    eyebrow: 'Airside',
    name: 'Air',
    title: 'Airport GSE Equipment',
    heroImage: '/images/Air.jpg',
    bgImage: '/images/Air-Equipment-Background-Image.png',
    accent: '#27aae1',
    intro:
      'From electric towbarless tractors to fixed pre-conditioned air, we supply the ground support equipment that keeps aircraft turning around — safely, cleanly and on schedule. Aligned to ICAO & IATA standards and backed by OEM-trained local technicians.',
    tags: ['ICAO / IATA aligned', 'Electric GSE ready', 'Local OEM support'],
    categories: [
      { title: 'Mobile Ground Support Equipment', description: 'Tractors, loaders, GPUs, ASUs and air-conditioning units built for continuous turnaround duty.' },
      { title: 'GSE Chargers', description: 'Fast, intelligent charging infrastructure to electrify your airside fleet.' },
      { title: 'Fixed Airport PCA & Ground Power', description: 'Pre-conditioned air and 400Hz solutions for gates and hardstands.' },
      { title: 'Regional MRO & GSE Accessories', description: 'Maintenance, repair and overhaul equipment plus everyday accessories.' },
      { title: 'Baggage Loading Assistance', description: 'Ergonomic systems that reduce manual handling and speed up loading.' },
    ],
    spotlight: {
      name: 'TPX-100E Electric Towbarless Tractor',
      oem: 'TLD',
      tagline: 'The flagship of clean, quiet aircraft pushback.',
      image: '/images/TLD-TPX-100-E-Electric-Towbarless-Tractor_Pushback-3-1.jpg',
      callouts: [
        { title: 'Fully Electric Drive', body: 'Zero airside emissions — built for airports electrifying their ground fleet.' },
        { title: 'Towbarless Pushback', body: 'Cradle-lift design for fast, towbar-free narrow-body turnarounds.' },
        { title: 'Continuous-Duty Design', body: 'Engineered by TLD for relentless, back-to-back pushback cycles.' },
        { title: 'Local OEM Support', body: 'Demo units, spare parts and OEM-trained technicians in Australia.' },
      ],
    },
    products: [
      { name: 'Towbarless Aircraft Tractors', blurb: 'TLD TPX-100E electric pushback for narrow & wide-body aircraft.', image: '/images/TLD-TPX-100-E-Electric-Towbarless-Tractor_Pushback-3-1.jpg' },
      { name: 'Conventional Aircraft Tractors', blurb: 'TLD TMX-150 heavy-duty towing for the full aircraft range.', image: '/images/TLD_conventional-aircraft-tractors_TMX-150.jpg' },
      { name: 'Cargo Loaders', blurb: 'TLD 121-S main-deck loaders for high-throughput freight.', image: '/images/TLD_loaders_121-S_Jan2020_121-S-Picture.jpg' },
      { name: 'Ground Power Units', blurb: 'JetGo 300 mobile GPU delivering clean 400Hz power airside.', image: '/images/JetGo-300-GPU_01.jpg' },
      { name: 'Air Start Units', blurb: 'TLD ASU-600 continuous-flow air start for engine spool-up.', image: '/images/TLD-Air-Start-Units-ASU-600-Series-Continuous-Flow-Air-Start.jpg' },
      { name: 'Air Conditioning Units', blurb: 'TLD/Lebrun GF30 wide-body mobile cabin cooling.', image: '/images/Mobile-Air-Conditioning-Unit-TLD_Lebrun-GF30-Wide-Body-V6.jpg' },
      { name: 'Fixed Pre-Conditioned Air (PCA)', blurb: 'Gate-mounted PCA for efficient, quiet aircraft conditioning.', image: '/images/PCA-Image.png' },
      { name: 'GSE Charger Solutions', blurb: 'ACT smart chargers to power an electric ground fleet.', image: '/images/ACT-Chargers.png' },
      { name: 'Lavatory & Water Trucks', blurb: 'TLD WSP-900 servicing units for potable & waste water.', image: '/images/TLD_lavatory-water-trucks_WSP-900_Jan2020_WSP-900_Picture.jpg' },
      { name: 'Trailers & Dollies', blurb: 'TLD CD-2300 container dollies for reliable ramp transfer.', image: '/images/TLD_dollies_CD-2300_Jan2020_CD-2300-Picture.jpg' },
      { name: 'Towbar & Head Equipment', blurb: 'AERO-JX towbars matched to every airframe type.', image: '/images/003340-AERO-JX-Towbar_01.jpg' },
      { name: 'Military Loaders', blurb: 'Ruggedised loaders for defence & specialist operations.', image: '/images/Military-Loader.png' },
    ],
  },
  {
    slug: 'rail',
    eyebrow: 'Trackside',
    name: 'Rail',
    title: 'Rail & Workshop Equipment',
    heroImage: '/images/Rail.jpg',
    bgImage: '/images/Rail-Equipment-Background-Image-2.png',
    accent: '#39b54a',
    intro:
      'Depot systems, maintenance equipment and shunting power engineered for Australian rail. From sand delivery and train wash to lifting jacks, drop tables and electric shunters — traceable, compliant and built to keep rolling stock in service.',
    tags: ['Rail-certified', 'Depot to mainline', 'Electric shunting'],
    categories: [
      { title: 'Depot Equipment', description: 'Sanding, wash systems and depot protection & control that keep depots safe and productive.' },
      { title: 'Rail Maintenance Equipment', description: 'Wheel lathes, drop tables, positioners, jacks and traversers for heavy maintenance.' },
      { title: 'Railcar Shunter & Shunt Vehicles', description: 'Diesel and electric shunting solutions for precise, efficient consist movement.' },
    ],
    spotlight: {
      name: 'LOK 16.150 Electric Shunt Tractor',
      oem: 'Zephir',
      tagline: 'Zero-emission muscle for the modern rail depot.',
      image: '/images/Zephir-LOK16-150-Electric-Shunt-Tractor-resized.jpg',
      callouts: [
        { title: 'Zero-Emission Shunting', body: 'Battery-electric power that cuts depot emissions without cutting pull.' },
        { title: 'Precise Low-Speed Control', body: 'Fine control for safe coupling and confident consist positioning.' },
        { title: 'Road–Rail Versatility', body: 'Moves freely across depot surfaces and onto rail where needed.' },
        { title: 'Certified for AU Networks', body: 'Supplied and supported to Australian rail compliance requirements.' },
      ],
    },
    products: [
      { name: 'Sand Delivery Systems', blurb: 'Silo-fed sanding to keep traction reliable across the network.', image: '/images/Sand-Silo-Image.png' },
      { name: 'Depot Protection & Control (DPS/DCS)', blurb: 'Interlocked protection systems safeguarding depot staff.', image: '/images/DPS-Product-Image.png' },
      { name: 'Train Wash Systems', blurb: 'High-efficiency wash equipment for fleet presentation.', image: '/images/Tram-Wash-Product-Image.png' },
      { name: 'Lathes & Borers', blurb: 'Danobat wheel lathes for precise re-profiling.', image: '/images/Wheel-Borer-Danobat-MAIN-1.jpg' },
      { name: 'Drop Tables', blurb: 'Whiting drop tables for bogie & wheelset exchange.', image: '/images/Drop-table-Whiting-1-2.jpg' },
      { name: 'Lifting Jacks & Hoists', blurb: 'Emanuel synchronised jacks for whole-vehicle lifting.', image: '/images/Emanuel-Lifting-Jack.png' },
      { name: 'Turntables & Traversers', blurb: 'Rail car turntables and traversers for depot flow.', image: '/images/Traverser-Product-Image.png' },
      { name: 'Electric Shunter Vehicles', blurb: 'Zephir LOK16 electric shunt tractor — zero-emission power.', image: '/images/Zephir-LOK16-150-Electric-Shunt-Tractor-resized.jpg' },
      { name: 'Diesel Shunt Vehicles', blurb: 'Zephir LOK6 road-rail shunters for flexible movement.', image: '/images/Zephir-LOK6.110S-Shunter-scaled-1.jpg' },
    ],
  },
  {
    slug: 'port',
    eyebrow: 'Dockside',
    name: 'Port',
    title: 'Industrial & Port Equipment',
    heroImage: '/images/Port.jpg',
    bgImage: '/images/Port-Equipment-Background-Image.png',
    accent: '#1490c7',
    intro:
      'Terminal handling, powered material movement and automation for modern ports. Translifters, cassettes, roll trailers, straddle carriers and AGVs — plus remote twistlocks, reefer power and smart technology from our ContainerMax and Smartquip units.',
    tags: ['RoRo & terminal', 'Automation ready', 'Reefer & smart tech'],
    categories: [
      { title: 'Terminal Handling Solutions', description: 'Translifters, cassettes, lift & roll trailers, towlifters and trestles for terminal flow.' },
      { title: 'Powered Material Handling', description: 'Straddle carriers and powered handling for heavy, repetitive terminal work.' },
      { title: 'Energy & Automation', description: 'Manual and automated AGVs that lift terminal productivity and safety.' },
      { title: 'Remote-Controlled Twistlocks', description: 'Faster, safer container securing with remote-operated twistlocks.' },
      { title: 'Container & Reefer Solutions', description: 'Container power supply and reefer monitoring, powered by ContainerMax.' },
      { title: 'Smart Technology Solutions', description: 'Sensing, lighting and automation delivered by Smartquip.' },
    ],
    spotlight: {
      name: 'Liftec Translifter',
      oem: 'Liftec',
      tagline: 'Heavy cargo flow, engineered for the terminal.',
      image: '/images/Translifter-Main-e1748926654933.png',
      callouts: [
        { title: 'Heavy Cassette Transfer', body: 'Moves fully loaded cassettes through the terminal with ease.' },
        { title: 'Built for RoRo Flow', body: 'Purpose-designed to keep roll-on/roll-off operations moving.' },
        { title: 'Low-Maintenance Design', body: 'Robust, serviceable engineering that maximises uptime.' },
        { title: 'Lifecycle Spare Parts', body: 'Genuine Liftec parts and local support across Australasia.' },
      ],
    },
    products: [
      { name: 'Translifters', blurb: 'Liftec translifters for efficient heavy-load terminal transfer.', image: '/images/Translifter-Main-e1748926654933.png' },
      { name: 'Cassettes', blurb: 'Novatech cassettes for cargo staging and RoRo handling.', image: '/images/Novatech-Cassette-Main.png' },
      { name: 'Roll Trailers', blurb: 'Novatech roll trailers built for the toughest terminals.', image: '/images/Novatech-Roll-Trailer-Main-1.png' },
      { name: 'Towlifters', blurb: 'Powered towlifters for precise, low-effort load movement.', image: '/images/Towlifter.png' },
      { name: 'Straddle Carriers', blurb: 'High-capacity straddle carriers for container stacking.', image: '/images/Straddle-Carrier.png' },
      { name: 'Automated AGVs', blurb: 'Manual & automated guided vehicles for terminal automation.', image: '/images/AGV-1.png' },
      { name: 'Reefer & Power Supply', blurb: 'ContainerMax reefer solutions and container power supply.', image: '/images/Reefer-Container.png' },
      { name: 'Smartquip Technology', blurb: 'Smart lighting, sensing and automation for terminals.', image: '/images/Smartquip-Abacus-Lighting.jpeg' },
    ],
  },
]

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug)
