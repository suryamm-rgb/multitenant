import type { ArrayField, Block, Field, TextField } from 'payload'

/**
 * Blocks for the Pattem International website (sites/pattem-international).
 * Each block matches one section of the approved design.
 */

const eyebrow: TextField = { name: 'eyebrow', type: 'text' }
const image = (name: string, label?: string): Field => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
})
const textItems = (name: string, minRows = 1): ArrayField => ({
  name,
  type: 'array',
  minRows,
  fields: [{ name: 'text', type: 'text', required: true }],
})

export const IntlHeroBlock: Block = {
  slug: 'intlHero',
  labels: { singular: 'Intl · Hero', plural: 'Intl · Hero' },
  fields: [
    {
      ...textItems('headlineLines', 1),
      admin: { description: 'Each line is revealed one after another. The 2nd line is shown in soft blue.' },
    },
    { name: 'lede', type: 'textarea' },
    { name: 'primaryLabel', type: 'text' },
    { name: 'primaryLink', type: 'text', defaultValue: '#contact' },
    { name: 'secondaryLabel', type: 'text' },
    { name: 'secondaryLink', type: 'text', defaultValue: '#capabilities' },
    image('backgroundImage', 'Background image (optional)'),
  ],
}

export const IntlAboutBlock: Block = {
  slug: 'intlAbout',
  labels: { singular: 'Intl · About', plural: 'Intl · About' },
  fields: [
    { ...eyebrow, defaultValue: 'About Pattem International' },
    { name: 'heading', type: 'textarea', required: true, admin: { description: 'Line breaks are kept.' } },
    { name: 'body', type: 'textarea' },
    { name: 'statement', type: 'text', admin: { description: 'Large statement, normal weight' } },
    { name: 'statementEmphasis', type: 'text', admin: { description: 'Bold part of the statement' } },
    { name: 'statementEnd', type: 'text', admin: { description: 'Text after the bold part' } },
    { name: 'footLabel', type: 'text' },
    { name: 'footLink', type: 'text', defaultValue: '#contact' },
    { name: 'note', type: 'text' },
    image('tileImage', 'Small tile image'),
    {
      name: 'images',
      type: 'array',
      maxRows: 2,
      fields: [image('image'), { name: 'alt', type: 'text' }],
    },
  ],
}

export const IntlCapabilitiesBlock: Block = {
  slug: 'intlCapabilities',
  labels: { singular: 'Intl · Capabilities (Land, Air, Sea)', plural: 'Intl · Capabilities' },
  fields: [
    { ...eyebrow, defaultValue: 'Land, air and sea' },
    { name: 'heading', type: 'text', required: true },
    { name: 'softHeading', type: 'text', admin: { description: 'Second line, shown in a softer colour' } },
    { name: 'lead', type: 'textarea' },
    { name: 'forkNote', type: 'text' },
    {
      name: 'modes',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'number', type: 'text', required: true, admin: { description: 'e.g. 01' } },
        { name: 'label', type: 'text', required: true, admin: { description: 'e.g. Land' } },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'discussHeading', type: 'text', defaultValue: 'Useful to discuss' },
        textItems('discuss', 0),
        { name: 'buttonLabel', type: 'text' },
        { name: 'buttonLink', type: 'text', defaultValue: '#contact' },
        { name: 'altNote', type: 'text', admin: { description: 'Optional "OR" note below the button' } },
        image('image'),
        { name: 'caption', type: 'text' },
      ],
    },
  ],
}

export const IntlTradeSupportBlock: Block = {
  slug: 'intlTradeSupport',
  labels: { singular: 'Intl · Trade support', plural: 'Intl · Trade support' },
  fields: [
    { ...eyebrow, defaultValue: 'Trade support' },
    { name: 'heading', type: 'text', required: true },
    { name: 'softHeading', type: 'text' },
    { name: 'lead', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    { name: 'note', type: 'textarea' },
  ],
}

export const IntlExpertiseBlock: Block = {
  slug: 'intlExpertise',
  labels: { singular: 'Intl · Expertise (bento grid)', plural: 'Intl · Expertise' },
  fields: [
    { ...eyebrow, defaultValue: 'What we handle' },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'paragraphs',
      type: 'array',
      maxRows: 3,
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    { name: 'ctaLabel', type: 'text' },
    { name: 'ctaLink', type: 'text', defaultValue: '#contact' },
    {
      name: 'tiles',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      admin: { description: 'The first tile is wide, the others fill the grid in order.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'art',
          type: 'select',
          required: true,
          defaultValue: 'map',
          options: [
            { label: 'Map of India (sourcing)', value: 'map' },
            { label: 'Lab report (testing)', value: 'lab' },
            { label: 'Certificates (compliance)', value: 'compliance' },
            { label: 'Packs (private label)', value: 'packs' },
            { label: 'Documents screen (paperwork)', value: 'docs' },
            { label: 'Container ship (freight)', value: 'ship' },
          ],
        },
      ],
    },
  ],
}

export const IntlAudiencesBlock: Block = {
  slug: 'intlAudiences',
  labels: { singular: 'Intl · Who we serve', plural: 'Intl · Who we serve' },
  fields: [
    { ...eyebrow, defaultValue: 'Who we serve' },
    { name: 'heading', type: 'text', required: true },
    { name: 'softHeading', type: 'text' },
    {
      name: 'cards',
      type: 'array',
      minRows: 1,
      maxRows: 2,
      fields: [
        { name: 'tag', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'fromLabel', type: 'text' },
        { name: 'toLabel', type: 'text' },
        {
          name: 'direction',
          type: 'select',
          defaultValue: 'exporter',
          options: [
            { label: 'Exporter (highlight start)', value: 'exporter' },
            { label: 'Buyer (highlight end)', value: 'buyer' },
          ],
        },
        { name: 'buttonLabel', type: 'text' },
        { name: 'buttonLink', type: 'text', defaultValue: '#contact' },
      ],
    },
  ],
}

export const IntlInsightsBlock: Block = {
  slug: 'intlInsights',
  labels: { singular: 'Intl · Blog insights', plural: 'Intl · Blog insights' },
  fields: [
    { ...eyebrow, defaultValue: 'Insights' },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'postCount',
      type: 'number',
      defaultValue: 4,
      min: 2,
      max: 8,
      admin: { description: 'Latest posts from the Posts collection: the newest is featured.' },
    },
  ],
}

export const IntlFaqBlock: Block = {
  slug: 'intlFaq',
  labels: { singular: 'Intl · FAQ', plural: 'Intl · FAQ' },
  fields: [
    { ...eyebrow, defaultValue: 'Practical questions' },
    { name: 'heading', type: 'text', required: true },
    { name: 'headingUnderlined', type: 'text', admin: { description: 'Last word(s), shown underlined' } },
    { name: 'lead', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
        { name: 'open', type: 'checkbox', defaultValue: false, label: 'Open by default' },
      ],
    },
  ],
}

export const IntlEnquiryBlock: Block = {
  slug: 'intlEnquiry',
  labels: { singular: 'Intl · Enquiry form', plural: 'Intl · Enquiry form' },
  fields: [
    { ...eyebrow, defaultValue: 'Contact' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    { name: 'notice', type: 'textarea', admin: { description: 'Shown above the submit button' } },
    { name: 'submitLabel', type: 'text', defaultValue: 'Send enquiry' },
  ],
}

export const intlBlocks = [
  IntlHeroBlock,
  IntlAboutBlock,
  IntlCapabilitiesBlock,
  IntlTradeSupportBlock,
  IntlExpertiseBlock,
  IntlAudiencesBlock,
  IntlInsightsBlock,
  IntlFaqBlock,
  IntlEnquiryBlock,
]
