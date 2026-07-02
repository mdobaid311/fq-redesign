export type Member = {
  name: string
  role: string
  division?: string
  photo: string
}

export const leadership: Member[] = [
  { name: 'John Steel', role: 'Chief Executive Officer', photo: '/images/John.Steel-02_WEB-S.jpg' },
  { name: 'Andrew Steel', role: 'Director', photo: '/images/Andy.Steel-02_WEB-S.jpg' },
  { name: 'Adam Krygger', role: 'Director', photo: '/images/Adam.Krygger-02_WEB-S.jpg' },
]

export const divisions: { title: string; blurb: string; members: Member[] }[] = [
  {
    title: 'Rail Division',
    blurb: 'The track specialists — depot systems, maintenance and shunting.',
    members: [
      { name: 'Steven Truong', role: 'Rail Specialist', division: 'Rail', photo: '/images/Steven-Truong_-Photo-min-Photoroom.png' },
      { name: 'Piotr Siwy', role: 'Rail Specialist', division: 'Rail', photo: '/images/Piotr.Siwy-02_WEB-S.jpg' },
      { name: 'Lyndon Hawke', role: 'Rail Specialist', division: 'Rail', photo: '/images/Lyndon.Hawke-02_WEB-S.jpg' },
    ],
  },
  {
    title: 'Air Division',
    blurb: 'Ground support experts keeping aircraft turning around.',
    members: [
      { name: 'Stuart Hand', role: 'GSE Specialist', division: 'Air', photo: '/images/Stuart.Hand-02_WEB-min.jpg' },
      { name: 'Scott Collins', role: 'GSE Specialist', division: 'Air', photo: '/images/Scott.Collins-02_WEB-min.jpg' },
      { name: 'Raffael Murdaca', role: 'GSE Specialist', division: 'Air', photo: '/images/Raffaele.Murdaca_02_PRINT-3-scaled.jpg' },
    ],
  },
  {
    title: 'Port Division',
    blurb: 'Port equipment specialists for terminal handling & automation.',
    members: [
      { name: 'Maarten van der Vorst', role: 'Port Specialist', division: 'Port', photo: '/images/Martin.VanDervorst-02_WEB-min.jpg' },
    ],
  },
]
