import type { Block } from 'payload'
import { ctaRow, captureProvenance, sectionHeading } from './fields'
import { templateBlocks } from './templates'

/* ─────────────────────────────────────────────────────────────
   1 · HERO
   Figma: Homepage › Frame 54 + Frame 56
   ───────────────────────────────────────────────────────────── */
export const Hero: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heroes' },
  imageAltText: 'Full-width hero with a background capture',
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'e.g. Birdscale Intelligence · From orbit to the ground' } },
    { name: 'heading', type: 'text', required: true, maxLength: 70 },
    {
      name: 'headingAccent',
      type: 'text',
      maxLength: 50,
      admin: { description: 'Second line of the heading, shown in the accent colour. Optional.' },
    },
    { name: 'body', type: 'textarea', maxLength: 260 },
    ctaRow,
    { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
  ],
}

/* ─────────────────────────────────────────────────────────────
   2 · PROCESS STEPS + TRUSTED BY
   Figma: Homepage › Ordered List - How Birdscale Intelligence works
   ───────────────────────────────────────────────────────────── */
export const ProcessSteps: Block = {
  slug: 'processSteps',
  dbName: 'pst',
  labels: { singular: 'Process steps', plural: 'Process steps' },
  fields: [
    {
      name: 'steps',
      type: 'array',
      minRows: 3,
      maxRows: 5,
      admin: { description: 'Numbering is automatic. Three to five steps; four is the designed layout.' },
      fields: [
        { name: 'kicker', type: 'text', required: true, admin: { description: 'e.g. Data in' } },
        { name: 'title', type: 'text', required: true, admin: { description: 'e.g. Every sensor' } },
        { name: 'body', type: 'textarea', required: true, maxLength: 130 },
      ],
    },
    {
      name: 'trustedBy',
      type: 'group',
      label: 'Trusted by row',
      fields: [
        { name: 'show', type: 'checkbox', defaultValue: true },
        { name: 'label', type: 'text', defaultValue: 'Trusted by' },
        { name: 'count', type: 'text', admin: { description: 'e.g. 22 customers' } },
        {
          name: 'customers',
          type: 'array',
          admin: {
            description:
              'Names only, as text. Do not add logos until written permission is on file for that client.',
          },
          fields: [{ name: 'name', type: 'text', required: true }],
        },
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   3 · TWO WAYS TO WORK WITH BIRDSCALE
   Figma: Homepage › Section - 2b
   ───────────────────────────────────────────────────────────── */
const panelItems = {
  name: 'items',
  type: 'array' as const,
  minRows: 2,
  maxRows: 6,
  fields: [
    { name: 'title', type: 'text' as const, required: true },
    { name: 'body', type: 'text' as const, required: true },
    { name: 'href', type: 'text' as const, required: true },
  ],
}

export const TwoPanels: Block = {
  slug: 'twoPanels',
  dbName: 'tp',
  labels: { singular: 'Two panels', plural: 'Two panels' },
  fields: [
    ...sectionHeading,
    {
      type: 'row',
      fields: [
        {
          name: 'left',
          type: 'group',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'titleAccent', type: 'text',
              admin: { description: "The second line of the title, set in the panel's accent colour." } },
            panelItems, ctaRow,
          ],
        },
        {
          name: 'right',
          type: 'group',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'titleAccent', type: 'text',
              admin: { description: "The second line of the title, set in the panel's accent colour." } },
            panelItems, ctaRow,
          ],
        },
      ],
    },
    {
      name: 'footnote',
      type: 'group',
      label: 'Strip below the panels',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'body', type: 'textarea' },
        { name: 'linkLabel', type: 'text' },
        { name: 'linkHref', type: 'text' },
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   4 · CAPTURE AT EVERY ALTITUDE
   Figma: Homepage › Frame 55. Tile widths are proportional to altitude.
   ───────────────────────────────────────────────────────────── */
export const AltitudeScale: Block = {
  slug: 'altitudeScale',
  dbName: 'alt',
  labels: { singular: 'Altitude scale', plural: 'Altitude scales' },
  fields: [
    ...sectionHeading,
    {
      name: 'tiers',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      admin: { description: 'Rendered as two rows. Tile width follows the weight you set.' },
      fields: [
        { name: 'value', type: 'text', required: true, admin: { description: 'e.g. 700 km' } },
        { name: 'label', type: 'text', required: true, admin: { description: 'e.g. Satellite' } },
        {
          name: 'weight',
          type: 'number',
          required: true,
          defaultValue: 2,
          min: 0.5,
          max: 6,
          admin: { description: 'Relative tile width. The Figma row widths are 0.81 / 2.14 / 1 and 1 / 1.08 / 1.93.' },
        },
        { name: 'image', type: 'upload', relationTo: 'media',
          admin: { description: 'The capture shown in this tile. Left empty, the tile falls back to the hatch texture.' } },
        captureProvenance,
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   5 · WHERE IS YOUR SITE  (interactive selector)
   Figma: Homepage › Frame 27
   ───────────────────────────────────────────────────────────── */
export const SiteSelector: Block = {
  slug: 'siteSelector',
  dbName: 'sel',
  labels: { singular: 'Site selector', plural: 'Site selectors' },
  fields: [
    ...sectionHeading,
    {
      name: 'options',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      fields: [
        { name: 'label', type: 'text', required: true, admin: { description: 'e.g. Lake and degraded land' } },
        { name: 'product', type: 'text', required: true, admin: { description: 'e.g. Earth Restore' } },
        { name: 'slug', type: 'text', required: true, admin: { description: 'e.g. build-safe' } },
        { name: 'question', type: 'text', required: true, admin: { description: 'e.g. I run a highway package. What do I get?' } },
        { name: 'title', type: 'text', required: true },
        { name: 'summary', type: 'textarea', required: true },
        { name: 'media', type: 'upload', relationTo: 'media',
          admin: { description: 'The capture shown beside this option. Left empty, the panel shows its ruled texture.' } },
        captureProvenance,
        {
          name: 'rows',
          type: 'array',
          maxRows: 4,
          fields: [
            { name: 'term', type: 'text', required: true },
            { name: 'detail', type: 'text', required: true },
          ],
        },
        ctaRow,
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   6 · REAL OUTPUTS  (tabbed product view)
   Figma: Homepage › Frame 26
   ───────────────────────────────────────────────────────────── */
export const ProductTabs: Block = {
  slug: 'productTabs',
  dbName: 'ptb',
  labels: { singular: 'Product tabs', plural: 'Product tabs' },
  fields: [
    ...sectionHeading,
    { name: 'breadcrumb', type: 'text', admin: { description: 'Fake URL bar, e.g. app.birdscale.* / build / highway-package-3 / october' } },
    {
      name: 'tabs',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        captureProvenance,
        { name: 'caption', type: 'text', admin: { description: 'What the capture is, e.g. drone orthomosaic.' } },
        { name: 'meta', type: 'text', admin: { description: 'The line under it: site, month, altitude and what the overlays are.' } },
        {
          /* Figma draws annotation boxes over the capture; they are positioned
             as percentages so they travel with whatever image is uploaded. */
          name: 'overlays',
          type: 'array',
          dbName: 'ovl',
          maxRows: 6,
          labels: { singular: 'Annotation', plural: 'Annotations' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'tone', type: 'select', enumName: 'enum_ovl_tone', defaultValue: 'alert',
              options: [{ label: 'Alert (red)', value: 'alert' }, { label: 'On plan (mint)', value: 'ok' }] },
            { name: 'top', type: 'number', required: true, admin: { description: '% from the top' } },
            { name: 'left', type: 'number', required: true, admin: { description: '% from the left' } },
            { name: 'width', type: 'number', required: true, admin: { description: '% of the width' } },
            { name: 'height', type: 'number', required: true, admin: { description: '% of the height' } },
          ],
        },
        {
          name: 'stats',
          type: 'array',
          maxRows: 4,
          fields: [
            { name: 'value', type: 'text', required: true },
            { name: 'label', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'disclaimer',
      type: 'text',
      admin: {
        description:
          'Shown under the panel. Required while any figure on this block is illustrative rather than from a real report.',
      },
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   7 · CASE BAND  (before / after + measured stats)
   Figma: Homepage › Frame 31, Periyanayagi Amman Lake
   ───────────────────────────────────────────────────────────── */
export const CaseBand: Block = {
  slug: 'caseBand',
  dbName: 'cb',
  labels: { singular: 'Case band', plural: 'Case bands' },
  fields: [
    ...sectionHeading,
    {
      name: 'views',
      type: 'array',
      maxRows: 6,
      admin: { description: 'The list down the left side.' },
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'before',
          type: 'group',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'caption', type: 'text' },
            captureProvenance,
          ],
        },
        {
          name: 'after',
          type: 'group',
          fields: [
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'caption', type: 'text' },
            captureProvenance,
          ],
        },
      ],
    },
    {
      name: 'method',
      type: 'array',
      maxRows: 4,
      admin: { description: 'How the record is made, shown as a single line of steps.' },
      fields: [{ name: 'step', type: 'text', required: true }],
    },
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
      ],
    },
    { name: 'body', type: 'textarea' },
    ctaRow,
  ],
}

/* ─────────────────────────────────────────────────────────────
   8 · TABBED PATHS  (Carbon)
   Figma: Homepage › Frame 50
   ───────────────────────────────────────────────────────────── */
export const TabbedPaths: Block = {
  slug: 'tabbedPaths',
  dbName: 'tpa',
  labels: { singular: 'Tabbed paths', plural: 'Tabbed paths' },
  fields: [
    ...sectionHeading,
    {
      name: 'paths',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true, admin: { description: 'The tab.' } },
        { name: 'eyebrow', type: 'text', admin: { description: 'Small line above the heading, e.g. Restoration and invasive removal.' } },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        captureProvenance,
        { name: 'caption', type: 'text', admin: { description: 'What the capture shows.' } },
        { name: 'meta', type: 'text', admin: { description: 'The line under it, e.g. Field photo · eye level · 4:3.' } },
        {
          name: 'registryStatus',
          type: 'select',
          enumName: 'enum_tpa_status',
          options: [
            { label: 'Live', value: 'live' },
            { label: 'In development', value: 'dev' },
            { label: 'Not ready', value: 'not-ready' },
            { label: 'To confirm with Birdscale', value: 'tbc' },
          ],
          defaultValue: 'tbc',
          admin: { description: 'Kept for the carbon pages. The homepage shows the alignment note below instead.' },
        },
        ctaRow,
      ],
    },
    { name: 'alignmentNote', type: 'textarea',
      admin: { description: 'The line under the panel naming which standards this is designed to align with, and that status is shown per project.' } },
    ctaRow,
  ],
}

/* ─────────────────────────────────────────────────────────────
   8b · RESULTS ROW
   Figma: Homepage › Frame 50 › 6:692. Four outcomes divided by
   vertical rules. The design ships [X] placeholders in three of
   them, so the figures are Birdscale's to supply.
   ───────────────────────────────────────────────────────────── */
export const ResultsRow: Block = {
  slug: 'resultsRow',
  dbName: 'rrw',
  labels: { singular: 'Results row', plural: 'Results rows' },
  fields: [
    {
      name: 'items',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'kicker', type: 'text', required: true, admin: { description: 'e.g. Build Safe · Highway' } },
        { name: 'value', type: 'text', required: true, admin: { description: 'The figure. Leave the design placeholder in place until Birdscale confirm a real one.' } },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   9 · STATEMENT BAND  (Why Birdscale)
   ───────────────────────────────────────────────────────────── */
export const StatementBand: Block = {
  slug: 'statementBand',
  dbName: 'stb',
  labels: { singular: 'Statement band', plural: 'Statement bands' },
  fields: [
    ...sectionHeading,
    ctaRow,
    {
      name: 'points',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'icon', type: 'upload', relationTo: 'media',
          admin: { description: 'Optional. Left empty, the card uses the Figma icon for this position.' } },
      ],
    },
    {
      name: 'tone',
      type: 'select',
      enumName: 'enum_stb_tone',
      defaultValue: 'mint',
      options: [
        { label: 'Mint', value: 'mint' },
        { label: 'Graphite', value: 'graphite' },
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   10 · RESOURCE CARDS
   ───────────────────────────────────────────────────────────── */
export const ResourceCards: Block = {
  slug: 'resourceCards',
  dbName: 'rsc',
  labels: { singular: 'Resource cards', plural: 'Resource cards' },
  fields: [
    ...sectionHeading,
    {
      name: 'cards',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'kicker', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   11 · BEFORE / AFTER SLIDER  (the dragging element)
   Figma: Dragging element frame. Reusable on any page.
   ───────────────────────────────────────────────────────────── */
export const BeforeAfter: Block = {
  slug: 'beforeAfter',
  dbName: 'ba',
  labels: { singular: 'Before and after slider', plural: 'Before and after sliders' },
  fields: [
    ...sectionHeading,
    {
      name: 'pairs',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true, admin: { description: 'Tab label, e.g. Build' } },
        { name: 'sublabel', type: 'text' },
        { name: 'beforeImage', type: 'upload', relationTo: 'media', required: true },
        { name: 'afterImage', type: 'upload', relationTo: 'media', required: true },
        { name: 'beforeTag', type: 'text', defaultValue: 'Before' },
        { name: 'afterTag', type: 'text', defaultValue: 'After' },
        { name: 'beforeDate', type: 'text' },
        { name: 'afterDate', type: 'text' },
        { name: 'caption', type: 'textarea' },
        {
          name: 'pins',
          type: 'array',
          maxRows: 6,
          admin: { description: 'Markers on the after capture. x and y are percentages.' },
          fields: [
            { name: 'x', type: 'number', required: true, min: 0, max: 100 },
            { name: 'y', type: 'number', required: true, min: 0, max: 100 },
            { name: 'title', type: 'text', required: true },
            { name: 'note', type: 'text', required: true },
          ],
        },
        {
          name: 'specs',
          type: 'array',
          maxRows: 3,
          fields: [
            { name: 'key', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'permissionNote', type: 'text', defaultValue: "Captures published with the site owner's written permission." },
    ctaRow,
  ],
}

/* ─────────────────────────────────────────────────────────────
   12 · FAQ
   ───────────────────────────────────────────────────────────── */
export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [
    ...sectionHeading,
    {
      name: 'questions',
      type: 'relationship',
      relationTo: 'faqs',
      hasMany: true,
      admin: { description: 'Pick from the shared FAQ library so an answer is written once and reused.' },
    },
  ],
}

/* ─────────────────────────────────────────────────────────────
   13 · CTA BAND
   ───────────────────────────────────────────────────────────── */
export const CtaBand: Block = {
  slug: 'ctaBand',
  dbName: 'cta',
  labels: { singular: 'CTA band', plural: 'CTA bands' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    ctaRow,
  ],
}

export const allBlocks = [
  ...templateBlocks,
  Hero,
  ProcessSteps,
  TwoPanels,
  AltitudeScale,
  SiteSelector,
  ProductTabs,
  CaseBand,
  TabbedPaths,
  ResultsRow,
  StatementBand,
  ResourceCards,
  BeforeAfter,
  FaqBlock,
  CtaBand,
]
