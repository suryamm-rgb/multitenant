// Fills the Pattem Foodworks home page with the blocks from the approved design.
// Run: pnpm seed:ffw           (replaces the sample home page only)
//      pnpm seed:ffw --force   (replaces the home page even if you edited it)
import 'dotenv/config'
import { getPayload } from 'payload'

import config from '../src/payload.config'

if (process.env.NODE_ENV === 'production') throw new Error('Refusing to seed in production')

const force = process.argv.includes('--force')
const T = (text: string) => ({ text })

const layout = [
  {
    blockType: 'ffwHero',
    line1: 'Food processing,',
    line2Italic: 'from',
    line2: 'farmers’ fields',
    line3: 'to everyday',
    line3Emphasis: 'meals.',
    description:
      'Pattem Foodworks connects with growers and brings advanced food processing to staples and masalas, making fuller use of raw ingredients along the way. Our packaged foods reach homes through retailers and distributors.',
    primaryLabel: 'Become a retail or distribution partner',
    primaryLink: '#partner',
    secondaryLabel: 'Follow the journey',
    secondaryLink: '#meet',
  },
  {
    blockType: 'ffwMeet',
    eyebrow: 'Meet Pattem Foodworks',
    heading: 'Food processing rooted in the people who grow it.',
    paragraphs: [
      T('Pattem Foodworks is the food-processing and supply venture of Pattem Group. We work with farmers and process staples such as rice and jowar, along with masalas, into packaged food products that reach homes through retailers and distributors.'),
      T('Advanced processing and fuller use of every ingredient carry the grower’s work forward, from the field to the name on the pack.'),
    ],
    badge: 'Pattem Group venture',
    mainTag: 'Grown',
    wideTag: 'Processed with care',
    smallTag: 'Reaching homes',
    quoteLabel: 'Where it starts',
    quoteMain: 'It begins with the people who grow it.',
    quoteSub: 'We work with farmers and bring advanced processing to staples and masalas, so more of every ingredient reaches the pack.',
    quoteLinkLabel: 'See how it is processed',
    quoteLink: '#processing',
    note: 'Illustrative images. They do not show documented Foodworks growers, staff, facilities or stores.',
  },
  {
    blockType: 'ffwProcessing',
    eyebrow: 'Advanced processing, made understandable',
    heading: 'Rice processing. Every grain has a purpose.',
    lead: 'Quality is built into every step. Scroll to follow rice from the first selection, through cleaning, hulling and milling, to finished packs of whole-grain rice and rice flour.',
    steps: [
      { title: 'Select with care', what: 'A sampling scoop lifts a representative sample of grain from the tray, taken from across the tray and not only the top.', why: 'Ingredient selection is the first quality decision.' },
      { title: 'Clean thoroughly', what: 'The sample is poured into the cleaner and travels over a sieve. Stones and chaff fall away along their own routes.', why: 'Separate unwanted material before milling.' },
      { title: 'Process with precision', what: 'Rollers remove the husk from the paddy. A separate milling step then turns the brown rice into white rice.', why: 'Controlled processing protects the grain.' },
      { title: 'Look closer at the grain', what: 'Whole rice slides to the end of the grader. Broken pieces drop through the screen.', why: 'Different grades can serve different purposes.' },
      { title: 'A useful next form', what: 'The broken pieces are carried into the flour mill. Fine rice flour comes out and collects in a bowl.', why: 'Broken rice becomes rice flour.' },
      { title: 'Verify the output', what: 'A sample of the flour is taken from the bowl and checked under a lens, against a blank checklist.', why: 'Check output against product requirements.' },
      { title: 'Pack with care', what: 'Rice flour is filled into a pouch and sealed. The finished whole rice is then filled and sealed the same way.', why: 'Check the fill, the seal and each finished pack.' },
      { title: 'Different ingredients. The same commitment.', what: 'Rice, rice flour, jowar and masalas each have their own methods, and each is packed with the same attention.', why: 'Methods vary by ingredient. The care does not.' },
    ],
    note: 'Illustrative animation of a proposed process, generated as concept art. Not footage of a Foodworks plant. Packs are generated concepts.',
  },
  {
    blockType: 'ffwCommitment',
    eyebrow: 'The Pattem Foodworks commitment',
    heading: 'Quality comes before shortcuts.',
    points: [
      { text: 'Quality before cost', icon: 'scale' },
      { text: 'Respect for ingredients', icon: 'leaf' },
      { text: 'Technology with purpose', icon: 'cog' },
      { text: 'Value in every harvest', icon: 'wheat' },
      { text: 'Responsibility in every pack', icon: 'pack' },
    ],
  },
  {
    blockType: 'ffwFoods',
    eyebrow: 'Our foods',
    heading: 'Packaged staples and masalas. The Foodworks name.',
    lead: 'The care behind the ingredient. The name on the pack.',
    families: [
      {
        title: 'Staples',
        meta: 'Rice · Jowar',
        products: [
          { name: 'Rice', description: 'Longer grains kept as rice; smaller grains processed into rice flour.' },
          { name: 'Jowar', description: 'Jowar, also known as sorghum, a staple grain, with its outer portion put to use as fodder.' },
        ],
      },
      { title: 'Masalas', products: [{ name: 'Masalas', description: 'Ground and blended spices for everyday cooking.' }] },
    ],
    note: 'Pouches shown are concept packs with blank labels. Final Foodworks packaging artwork will replace them.',
    ctaLabel: 'Ask about the range',
    ctaLink: '#partner',
  },
  {
    blockType: 'ffwFarmers',
    openEyebrow: 'Good food begins with the grower',
    openHeading: 'Connected to the hands that grow our food.',
    openLead: 'Working with farmers across India to bring quality ingredients into the Foodworks journey.',
    sourcingEyebrow: 'Farmer sourcing',
    sourcingHeading: 'Working with farmers across India',
    sourcingBody: 'Pattem Foodworks connects with farmers across India to source ingredients for staples such as rice and jowar, and for masalas. These farmer connections are the starting point of our commitment to quality food.',
    markerNote: 'Connection markers are illustrative. Confirmed locations will replace this preview.',
    roleEyebrow: 'The role of Pattem Foodworks',
    roleHeading: 'From sourcing to packaged food',
    roleBody: 'Pattem Foodworks brings farmer sourcing and food processing together to create packaged staples and masalas. Our focus is to carry ingredient quality forward through processing and packaging, then reach homes through retailers and distributors.',
    familyEyebrow: 'The journey finds its purpose here',
    familyHeading: 'Reaching your family’s table.',
    familyBody: 'Through our retail and distribution partners. For the meals you share.',
    imageCaption: 'Illustrative image',
  },
  {
    blockType: 'ffwOrganic',
    eyebrow: 'Organic and conventional food',
    heading: 'Organic and conventional staples, growing towards more organic.',
    intro: 'We believe good food should reach everyone. Organic farming alone cannot yet feed everyone, so Pattem Foodworks provides both organic and conventional rice, jowar and everyday staples. Organic is for customers who choose it, and conventional keeps everyday food within reach of more families, while we keep moving towards organic.',
    aimLabel: 'Our aim',
    aimText: 'More organic, for a better future. We support both today and are steadily moving towards organic food.',
  },
  {
    blockType: 'ffwPartners',
    eyebrow: 'Bring Pattem Foodworks to more kitchens',
    heading: 'Retail and distribution partnerships.',
    path: [
      { title: 'Farmer sourcing', body: 'Farmers across India growing rice, jowar and more.' },
      { title: 'Food processing', body: 'Advanced processing and fuller use of every ingredient.' },
      { title: 'Foodworks packs', body: 'Premium branded staples and masalas, packed for the kitchen.' },
      { title: 'Trade partners', body: 'Taking the packs to retail shelves and distribution markets.', here: 'Where partners belong' },
      { title: 'Family homes', body: 'Where the food is cooked, served and shared every day.' },
    ],
    bannerEyebrow: 'Retail and distribution',
    bannerHeading: 'Bring the range to your shelves.',
    bannerText: 'Talk to us about stocking Foodworks rice, jowar and masalas, or carrying them to the markets you serve.',
    bannerLabel: 'Discuss a retail or distribution partnership',
    bannerLink: '#enquire',
  },
  {
    blockType: 'ffwEnquiry',
    eyebrow: 'Start the conversation',
    heading: 'Let’s carry this journey forward.',
    lead: 'Growers, purposeful processing and the people who choose the food. Tell us about your business, your market and the products you have in mind.',
    roles: ['Retailer', 'Distributor', 'Bulk or food-service buyer', 'Grower or raw-material supplier', 'Equipment vendor', 'Other'].map(T),
    interests: ['Rice', 'Jowar', 'Masalas', 'Not sure yet'].map(T),
    notice: 'Design preview: this form is not yet connected to a Foodworks inbox, so nothing was sent.',
    submitLabel: 'Send enquiry',
  },
]

const payload = await getPayload({ config })

const tenant = (await payload.find({ collection: 'tenants', where: { slug: { equals: 'pattem-foodwork' } }, limit: 1, depth: 0 })).docs[0]
if (!tenant) throw new Error('Tenant "pattem-foodwork" not found. Run `pnpm seed` first.')

const home = (
  await payload.find({
    collection: 'pages',
    where: { and: [{ tenant: { equals: tenant.id } }, { slug: { equals: 'home' } }] },
    limit: 1,
    depth: 0,
  })
).docs[0]

const first = home?.layout?.[0] as { blockType?: string; heading?: string } | undefined
const isSample = !home?.layout?.length || (first?.blockType === 'hero' && first.heading?.startsWith('Welcome to'))

if (home && !isSample && !force) {
  console.log(first?.blockType === 'ffwHero' ? 'Home page already uses the design blocks. Use --force to reset it.' : 'Home page has custom content. Use --force to replace it.')
} else if (home) {
  await payload.update({ collection: 'pages', id: home.id, data: { layout: layout as never } })
  console.log('Updated home page with', layout.length, 'blocks')
} else {
  await payload.create({ collection: 'pages', data: { title: 'Pattem Foodworks', slug: 'home', tenant: tenant.id, layout: layout as never } })
  console.log('Created home page with', layout.length, 'blocks')
}
process.exit(0)
