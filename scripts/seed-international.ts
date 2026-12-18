// Fills the Pattem International home page with the blocks from the approved design.
// Run: pnpm seed:intl           (replaces the sample home page only)
//      pnpm seed:intl --force   (replaces the home page even if you edited it)
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../src/payload.config'

const T = (text: string) => ({ text })

const layout = [
  {
    blockType: 'intlHero',
    headlineLines: [T('International logistics.'), T('Taking your business beyond borders.')],
    lede: 'Land transport, air cargo and sea freight from India to the world. For Indian exporters and overseas buyers, coordinated by Pattem International.',
    primaryLabel: 'Plan your next shipment',
    primaryLink: '#contact',
    secondaryLabel: 'Explore our capabilities',
    secondaryLink: '#capabilities',
  },
  {
    blockType: 'intlAbout',
    eyebrow: 'About Pattem International',
    heading: 'Built around trade,\nnot just transport.',
    body: 'Pattem International is the international-logistics venture of Pattem Group. We bring land, air and sea transportation together with the coordination that cross-border business requires.',
    statement: 'Every shipment has a journey.',
    statementEmphasis: 'Pattem International makes sure it is coordinated around your business',
    statementEnd:
      '— connecting goods, trade documentation and suppliers by land, air and sea, from India to the world.',
    footLabel: 'Part of Pattem Group · Export logistics from India',
    footLink: '#contact',
    note: 'Illustrative imagery.',
  },
  {
    blockType: 'intlCapabilities',
    eyebrow: 'Land, air and sea',
    heading: 'Three ways to move.',
    softHeading: 'One coordinated approach.',
    lead: 'Each transport mode has its own role. The right combination depends on the cargo, the route and the timing of your shipment.',
    forkNote: 'Road connects the journey. Air or sea carries it internationally.',
    modes: [
      {
        number: '01',
        label: 'Land',
        title: 'Land transportation',
        body: 'The road connection between where goods begin and the next stage of their journey. Our land transportation services are planned as part of the wider shipment, not as a separate trip.',
        discussHeading: 'Useful to discuss',
        discuss: [
          T('Where the goods are collected, and when they are ready'),
          T('Cargo size and handling needs'),
          T('The next stage: an airport, a port or another agreed point'),
        ],
        buttonLabel: 'Discuss land transportation',
        buttonLink: '#contact',
        caption: 'Concept brand application. Not a Pattem-owned vehicle.',
      },
      {
        number: '02',
        label: 'Air',
        title: 'Air cargo',
        body: 'Air transport for time-sensitive international shipments. Our air cargo services start from the origin, destination and timing, so the appropriate movement can be considered.',
        discussHeading: 'Useful to discuss',
        discuss: [
          T('Origin in India and destination'),
          T('When the goods need to arrive'),
          T('Approximate weight and dimensions'),
        ],
        buttonLabel: 'Discuss air cargo',
        buttonLink: '#contact',
        altNote:
          'Air cargo and sea freight are alternative international legs. A shipment uses the one that suits it, not both by default.',
        caption: 'Generated illustrative scene. Not a Pattem aircraft or shipment.',
      },
      {
        number: '03',
        label: 'Sea',
        title: 'Sea freight',
        body: 'Ocean transport for goods moving between international markets. Our sea freight services are shaped by the cargo, the shipment size and the destination.',
        discussHeading: 'Useful to discuss',
        discuss: [
          T('What the cargo is and how much of it there is'),
          T('Where it starts in India and where it is going'),
          T('When the goods will be ready to move'),
        ],
        buttonLabel: 'Discuss sea freight',
        buttonLink: '#contact',
        caption: 'Generated illustrative scene. Not a Pattem vessel or shipment.',
      },
    ],
  },
  {
    blockType: 'intlTradeSupport',
    eyebrow: 'Trade support',
    heading: 'More than movement.',
    softHeading: 'Coordination across the journey.',
    lead: "Cross-border shipments involve goods, information and several parties. Pattem International's role brings those requirements into one connected logistics discussion.",
    items: [
      { title: 'Shipment coordination', body: 'Aligning origin, destination, readiness and transport needs so each stage of the movement fits the next.' },
      { title: 'Trade documentation', body: 'Preparing the records and information each shipment needs, handled alongside the movement itself.' },
      { title: 'Supplier liaison', body: 'Connecting suppliers, partners and shipment inputs so the whole chain works from the same details.' },
      { title: 'Customs coordination', body: 'Coordination and filing support for customs steps. Scope is set per shipment; no clearance is guaranteed.' },
    ],
    note: "These support areas are described on Pattem International's official page. The exact support for your shipment is agreed in conversation; this page does not describe a fixed service package, an automated platform or a licensed customs brokerage.",
  },
  {
    blockType: 'intlExpertise',
    eyebrow: 'What we handle',
    heading: 'Built for buyers who can’t afford surprises',
    paragraphs: [
      { text: 'Pattem International ships India’s staple grains, pulses and spices to importers, distributors and retail brands abroad. Each consignment is matched to your market’s rules before a single bag is packed.' },
      { text: 'We take care of crop selection, testing, documents and freight under one contract. You deal with one team instead of five vendors, and you can see where your order stands at every stage.' },
      { text: 'That leaves you free to plan shelf space, pricing and your next order, not chase paperwork.' },
    ],
    ctaLabel: 'Request a product catalogue',
    ctaLink: '#contact',
    tiles: [
      { art: 'map', title: 'Origin-led sourcing', body: 'Each product comes from the region known for it: basmati from the Punjab belt, chillies from Guntur, turmeric from Lakadong, cardamom from Idukki.' },
      { art: 'lab', title: 'Lab-verified lots', body: 'Every lot is tested for moisture, purity and pesticide residue before dispatch, and the report travels with the shipment.' },
      { art: 'compliance', title: 'Market-ready compliance', body: 'Labelling, residue limits and certificates are checked against the destination country’s rules: EU, GCC, US, UK and more.' },
      { art: 'packs', title: 'Private label & custom packing', body: 'We pack in your brand, your bag sizes and your language, from 1 kg retail packs to 50 kg bulk sacks.' },
      { art: 'docs', title: 'Export paperwork, handled', body: 'Invoices, packing lists, phytosanitary and origin certificates, and bills of lading are prepared, checked and shared in one place.' },
      { art: 'ship', title: 'Freight to your port', body: 'FOB or CIF, by full or part container. We book space, insure cargo and update you from loading to arrival.' },
    ],
  },
  {
    blockType: 'intlAudiences',
    eyebrow: 'Who we serve',
    heading: 'For Indian exporters.',
    softHeading: 'For overseas buyers.',
    cards: [
      {
        tag: 'Sending from India',
        title: 'Indian exporters',
        body: 'Arrange the movement of goods from India to an overseas market. Discuss your cargo, destination and the logistics support your export requires.',
        fromLabel: 'Your goods, India',
        toLabel: 'Overseas market',
        direction: 'exporter',
        buttonLabel: 'Discuss an export shipment',
        buttonLink: '#contact',
      },
      {
        tag: 'Receiving from India',
        title: 'Overseas buyers',
        body: 'Coordinate goods purchased from an Indian supplier. Discuss the origin in India, the international movement and the support needed for your shipment.',
        fromLabel: 'Your supplier, India',
        toLabel: 'Your business',
        direction: 'buyer',
        buttonLabel: 'Discuss shipping from India',
        buttonLink: '#contact',
      },
    ],
  },
  { blockType: 'intlInsights', eyebrow: 'Insights', heading: 'Notes for exporters and overseas buyers', postCount: 4 },
  {
    blockType: 'intlFaq',
    eyebrow: 'Practical questions',
    heading: 'Plan the conversation before the',
    headingUnderlined: 'shipment.',
    lead: 'Short answers to the questions that usually come before a first enquiry.',
    items: [
      { open: true, question: 'Does Pattem International cover land, air and sea transportation?', answer: 'Yes. Pattem International covers land transportation, air cargo and sea freight. Share your cargo and route, and the support your shipment requires can be established.' },
      { open: true, question: 'Can overseas buyers enquire directly?', answer: 'Yes. Overseas buyers purchasing from Indian suppliers can discuss the movement of their goods from India directly. The enquiry covers logistics; it does not involve sourcing products or vouching for a supplier.' },
      { question: 'What should I share in an enquiry?', answer: 'Your organisation, the goods, the origin and the destination. Approximate shipment size and when the goods will be ready help, if you know them.' },
      { question: 'Can I discuss documentation and customs coordination?', answer: 'Yes. Both are part of the company’s trade-support role. Share the shipment requirement so the relevant scope can be clarified. This is coordination support, not a legal ruling or a guaranteed clearance outcome.' },
      { question: 'Can I choose between air cargo and sea freight?', answer: 'Yes. Air cargo and sea freight are alternative international legs, so a shipment uses the one that suits the cargo, the route and the timing. Share the details and the options can be discussed.' },
      { question: 'Is land transportation part of the same shipment?', answer: 'Yes. Road transport is planned as part of the wider shipment, connecting where the goods begin with an airport, a port or another agreed point.' },
      { question: 'Is the enquiry form a booking or a quote?', answer: 'No. The form starts a conversation about your shipment. It is an enquiry, not a booking or a quote.' },
      { question: 'Is customs clearance guaranteed?', answer: 'No. Customs support is coordination and filing support, with the scope confirmed for each shipment. No clearance outcome is guaranteed.' },
    ],
  },
  {
    blockType: 'intlEnquiry',
    eyebrow: 'Contact',
    heading: 'Your next shipment starts here.',
    lead: 'Tell us what needs to move, where it begins and where it needs to go.',
    notice: 'Development version: submissions are switched off. Nothing you enter is sent or stored. This is an enquiry, not a booking or a quote.',
    submitLabel: 'Send enquiry',
  },
]

const POSTS = [
  { title: 'How to plan a shipment from India: land, air or sea, and what to share first', slug: 'plan-a-shipment-from-india', excerpt: 'A short guide to the details that make a first logistics conversation productive.' },
  { title: 'Air cargo or sea freight: questions to ask before you choose', slug: 'air-cargo-or-sea-freight', excerpt: 'Timing, cargo size and cost: how to weigh the two international legs.' },
]

const force = process.argv.includes('--force')
const payload = await getPayload({ config })

const tenant = (await payload.find({ collection: 'tenants', where: { slug: { equals: 'pattem-international' } }, limit: 1 })).docs[0]
if (!tenant) {
  console.error('Tenant "pattem-international" not found. Run pnpm seed first, or create it in the admin.')
  process.exit(1)
}

const home = (
  await payload.find({
    collection: 'pages',
    where: { and: [{ tenant: { equals: tenant.id } }, { slug: { equals: 'home' } }] },
    limit: 1,
    depth: 0,
  })
).docs[0]

// Safety: do not overwrite a home page someone has already written by hand.
const first = home?.layout?.[0] as { blockType?: string; heading?: string } | undefined
const isSample = !home?.layout?.length || (first?.blockType === 'hero' && first.heading?.startsWith('Welcome to'))
const alreadyDesign = first?.blockType === 'intlHero'

if (home && !isSample && !force) {
  console.log(alreadyDesign ? 'Home page already uses the design blocks. Use --force to reset it.' : 'Home page has custom content. Use --force to replace it.')
} else if (home) {
  await payload.update({ collection: 'pages', id: home.id, data: { layout: layout as never } })
  console.log('Updated home page with', layout.length, 'blocks')
} else {
  await payload.create({ collection: 'pages', data: { title: 'Pattem International', slug: 'home', tenant: tenant.id, layout: layout as never } })
  console.log('Created home page with', layout.length, 'blocks')
}

for (const [i, p] of POSTS.entries()) {
  const exists = await payload.count({ collection: 'posts', where: { and: [{ tenant: { equals: tenant.id } }, { slug: { equals: p.slug } }] } })
  if (exists.totalDocs) continue
  await payload.create({
    collection: 'posts',
    data: {
      ...p,
      author: 'Pattem International',
      publishedAt: new Date(Date.now() - (i + 1) * 86400000).toISOString(),
      body: `${p.excerpt}\n\nThis is a sample article. Replace it in the admin under Posts.`,
      tenant: tenant.id,
    },
  })
  console.log('Created post:', p.slug)
}
process.exit(0)
