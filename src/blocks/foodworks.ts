import type { ArrayField, Block, Field } from 'payload'

/**
 * Blocks for the Pattem Foodworks website (sites/pattem-foodwork).
 * Each block matches one section of the approved design. Images are optional:
 * without one the site shows a styled placeholder.
 */

const image = (name: string, label?: string): Field => ({ name, label, type: 'upload', relationTo: 'media' })
const textItems = (name: string, minRows = 1): ArrayField => ({
  name,
  type: 'array',
  minRows,
  fields: [{ name: 'text', type: 'text', required: true }],
})

export const FfwHeroBlock: Block = {
  slug: 'ffwHero',
  labels: { singular: 'Foodworks · Hero', plural: 'Foodworks · Hero' },
  fields: [
    { name: 'line1', type: 'text', required: true, admin: { description: 'e.g. Food processing,' } },
    { name: 'line2Italic', type: 'text', admin: { description: 'Small italic lead-in, e.g. from' } },
    { name: 'line2', type: 'text', admin: { description: "e.g. farmers' fields" } },
    { name: 'line3', type: 'text', admin: { description: 'e.g. to everyday' } },
    { name: 'line3Emphasis', type: 'text', admin: { description: 'Bold underlined word, e.g. meals.' } },
    { name: 'description', type: 'textarea' },
    { name: 'primaryLabel', type: 'text' },
    { name: 'primaryLink', type: 'text', defaultValue: '#partner' },
    { name: 'secondaryLabel', type: 'text' },
    { name: 'secondaryLink', type: 'text', defaultValue: '#meet' },
    image('backgroundImage', 'Background image (optional)'),
    { name: 'imageAlt', type: 'text' },
  ],
}

export const FfwMeetBlock: Block = {
  slug: 'ffwMeet',
  labels: { singular: 'Foodworks · Meet', plural: 'Foodworks · Meet' },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'Meet Pattem Foodworks' },
    { name: 'heading', type: 'text', required: true },
    textItems('paragraphs', 1),
    { name: 'badge', type: 'text', admin: { description: 'e.g. Pattem Group venture' } },
    { name: 'mainImage', type: 'upload', relationTo: 'media', label: 'Large image' },
    { name: 'mainTag', type: 'text' },
    image('wideImage', 'Wide image'),
    { name: 'wideTag', type: 'text' },
    image('smallImage', 'Small image'),
    { name: 'smallTag', type: 'text' },
    { name: 'quoteLabel', type: 'text' },
    { name: 'quoteMain', type: 'text' },
    { name: 'quoteSub', type: 'textarea' },
    { name: 'quoteLinkLabel', type: 'text' },
    { name: 'quoteLink', type: 'text', defaultValue: '#processing' },
    { name: 'note', type: 'text' },
  ],
}

export const FfwProcessingBlock: Block = {
  slug: 'ffwProcessing',
  labels: { singular: 'Foodworks · Processing', plural: 'Foodworks · Processing' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'what', type: 'textarea', label: 'What happens' },
        { name: 'why', type: 'textarea', label: 'Why it matters' },
        image('image', 'Illustration (optional)'),
        { name: 'alt', type: 'text' },
      ],
    },
    { name: 'note', type: 'text' },
  ],
}

export const FfwCommitmentBlock: Block = {
  slug: 'ffwCommitment',
  labels: { singular: 'Foodworks · Commitment', plural: 'Foodworks · Commitment' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    image('wheelImage', 'Centre emblem (optional)'),
    {
      name: 'points',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'text', type: 'text', required: true },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'scale',
          options: ['scale', 'leaf', 'cog', 'wheat', 'pack'],
        },
      ],
    },
  ],
}

export const FfwFoodsBlock: Block = {
  slug: 'ffwFoods',
  labels: { singular: 'Foodworks · Our foods', plural: 'Foodworks · Our foods' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'text' },
    {
      name: 'families',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, admin: { description: 'e.g. Staples' } },
        { name: 'meta', type: 'text', admin: { description: 'e.g. Rice · Jowar' } },
        {
          name: 'products',
          type: 'array',
          minRows: 1,
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'description', type: 'textarea' },
            image('image', 'Pack image (optional)'),
            { name: 'alt', type: 'text' },
          ],
        },
      ],
    },
    { name: 'note', type: 'text' },
    { name: 'ctaLabel', type: 'text' },
    { name: 'ctaLink', type: 'text', defaultValue: '#partner' },
  ],
}

export const FfwFarmersBlock: Block = {
  slug: 'ffwFarmers',
  labels: { singular: 'Foodworks · Farmers to family', plural: 'Foodworks · Farmers to family' },
  fields: [
    { name: 'openEyebrow', type: 'text' },
    { name: 'openHeading', type: 'text', required: true },
    { name: 'openLead', type: 'textarea' },
    image('farmerImage', 'Farmer image (optional)'),
    { name: 'sourcingEyebrow', type: 'text' },
    { name: 'sourcingHeading', type: 'text' },
    { name: 'sourcingBody', type: 'textarea' },
    { name: 'markerNote', type: 'text' },
    { name: 'roleEyebrow', type: 'text' },
    { name: 'roleHeading', type: 'text' },
    { name: 'roleBody', type: 'textarea' },
    { name: 'familyEyebrow', type: 'text' },
    { name: 'familyHeading', type: 'text' },
    { name: 'familyBody', type: 'textarea' },
    image('familyImage', 'Family image (optional)'),
    { name: 'imageCaption', type: 'text', defaultValue: 'Illustrative image' },
  ],
}

export const FfwOrganicBlock: Block = {
  slug: 'ffwOrganic',
  labels: { singular: 'Foodworks · Organic', plural: 'Foodworks · Organic' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'intro', type: 'textarea' },
    image('backgroundImage', 'Background image (optional)'),
    { name: 'aimLabel', type: 'text', defaultValue: 'Our aim' },
    { name: 'aimText', type: 'text' },
  ],
}

export const FfwPartnersBlock: Block = {
  slug: 'ffwPartners',
  labels: { singular: 'Foodworks · Partners', plural: 'Foodworks · Partners' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    {
      name: 'path',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'here', type: 'text', admin: { description: 'Highlight label, e.g. Where partners belong' } },
      ],
    },
    { name: 'bannerEyebrow', type: 'text' },
    { name: 'bannerHeading', type: 'text' },
    { name: 'bannerText', type: 'textarea' },
    { name: 'bannerLabel', type: 'text' },
    { name: 'bannerLink', type: 'text', defaultValue: '#enquire' },
    image('bannerImage', 'Banner image (optional)'),
  ],
}

export const FfwEnquiryBlock: Block = {
  slug: 'ffwEnquiry',
  labels: { singular: 'Foodworks · Enquiry', plural: 'Foodworks · Enquiry' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    textItems('roles', 1),
    textItems('interests', 1),
    { name: 'notice', type: 'text', admin: { description: 'Shown after submit while no inbox is connected.' } },
    { name: 'submitLabel', type: 'text', defaultValue: 'Send enquiry' },
  ],
}

export const ffwBlocks: Block[] = [
  FfwHeroBlock,
  FfwMeetBlock,
  FfwProcessingBlock,
  FfwCommitmentBlock,
  FfwFoodsBlock,
  FfwFarmersBlock,
  FfwOrganicBlock,
  FfwPartnersBlock,
  FfwEnquiryBlock,
]
