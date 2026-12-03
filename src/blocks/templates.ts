import type { Block } from 'payload'
import { ctaRow, captureProvenance, sectionHeading } from './fields'

const figure = (name: string) => ({
  name,
  type: 'group' as const,
  fields: [
    { name: 'image', type: 'upload' as const, relationTo: 'media' as const },
    { name: 'caption', type: 'text' as const },
    { name: 'overlay', type: 'text' as const, admin: { description: 'Short label drawn over the image.' } },
    captureProvenance,
  ],
})

/* ══════════ OVERVIEW TEMPLATE ══════════ */

export const SplitHero: Block = {
  slug: 'splitHero',
  dbName: 'sh',
  labels: { singular: 'Split hero', plural: 'Split heroes' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    ctaRow,
    figure('media'),
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      admin: { description: 'Optional strip under the hero.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'meta', type: 'text' },
      ],
    },
  ],
}

export const ProcessArticles: Block = {
  slug: 'processArticles',
  dbName: 'pa',
  labels: { singular: 'Process articles', plural: 'Process articles' },
  admin: { group: 'Overview' } as any,
  fields: [
    ...sectionHeading,
    {
      name: 'articles',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      admin: { description: 'Media alternates side automatically.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'lead', type: 'text' },
        {
          name: 'points',
          type: 'array',
          maxRows: 5,
          fields: [{ name: 'point', type: 'text', required: true }],
        },
        figure('primary'),
        figure('secondary'),
      ],
    },
  ],
}

export const ComparisonTable: Block = {
  slug: 'comparisonTable',
  dbName: 'cmp',
  labels: { singular: 'Comparison table', plural: 'Comparison tables' },
  fields: [
    ...sectionHeading,
    { name: 'leftTitle', type: 'text', required: true, defaultValue: 'How it is done now' },
    { name: 'rightTitle', type: 'text', required: true, defaultValue: 'How it is done here' },
    {
      name: 'rows',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      admin: { description: 'One row is one pair, so the two sides always line up.' },
      fields: [
        { name: 'leftTitle', type: 'text' },
        { name: 'left', type: 'textarea', required: true },
        { name: 'rightTitle', type: 'text' },
        { name: 'right', type: 'textarea', required: true },
      ],
    },
    { name: 'footnote', type: 'textarea' },
  ],
}

export const ModuleGrid: Block = {
  slug: 'moduleGrid',
  dbName: 'mod',
  labels: { singular: 'Module grid', plural: 'Module grids' },
  fields: [
    ...sectionHeading,
    {
      name: 'modules',
      type: 'array',
      minRows: 2,
      maxRows: 9,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'href', type: 'text' },
        {
          name: 'status',
          type: 'select',
          enumName: 'enum_mod_status',
          defaultValue: 'live',
          options: [
            { label: 'Live', value: 'live' },
            { label: 'In development', value: 'dev' },
            { label: 'To confirm', value: 'tbc' },
          ],
        },
      ],
    },
  ],
}

export const FigureGrid: Block = {
  slug: 'figureGrid',
  dbName: 'fgr',
  labels: { singular: 'Figure grid', plural: 'Figure grids' },
  fields: [
    ...sectionHeading,
    {
      name: 'figures',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'title', type: 'text' },
        { name: 'body', type: 'text' },
        { name: 'caption', type: 'text', admin: { description: 'The small line under the frame, e.g. Real capture' } },
        captureProvenance,
        {
          name: 'size',
          type: 'select',
          enumName: 'enum_fgr_size',
          defaultValue: 'small',
          options: [
            { label: 'Large', value: 'large' },
            { label: 'Wide', value: 'wide' },
            { label: 'Small', value: 'small' },
          ],
        },
      ],
    },
  ],
}

export const StatsRow: Block = {
  slug: 'statsRow',
  dbName: 'srw',
  labels: { singular: 'Stats row', plural: 'Stats rows' },
  fields: [
    {
      name: 'stats',
      type: 'array',
      minRows: 2,
      maxRows: 5,
      admin: {
        description:
          'Specification figures only, such as 2 cm/px or ±5 cm. Outcome claims need a source, and an unapproved number should not ship.',
      },
      fields: [
        { name: 'value', type: 'text', required: true },
        { name: 'label', type: 'text', required: true },
        { name: 'approved', type: 'checkbox', defaultValue: false, admin: { description: 'Tick once Birdscale has confirmed this figure.' } },
      ],
    },
  ],
}

export const CrossSell: Block = {
  slug: 'crossSell',
  dbName: 'xs',
  labels: { singular: 'Cross sell', plural: 'Cross sells' },
  fields: [
    ...sectionHeading,
    {
      name: 'cards',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'product', type: 'text', required: true },
        { name: 'chipLeft', type: 'text' },
        { name: 'chipRight', type: 'text' },
        { name: 'body', type: 'textarea' },
        { name: 'linkLabel', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

/* ══════════ FEATURE PAGE TEMPLATE ══════════ */

export const AnnotatedVisual: Block = {
  slug: 'annotatedVisual',
  dbName: 'av',
  labels: { singular: 'Annotated product view', plural: 'Annotated product views' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    ctaRow,
    { name: 'viewLabel', type: 'text', admin: { description: 'e.g. THE PROGRESS VIEW' } },
    { name: 'viewCaption', type: 'text', admin: { description: 'e.g. What you land on when you open a site' } },
    { name: 'image', type: 'upload', relationTo: 'media' },
    captureProvenance,
    {
      name: 'pins',
      type: 'array',
      maxRows: 6,
      admin: { description: 'Numbered callouts. x and y are percentages of the image.' },
      fields: [
        { name: 'x', type: 'number', required: true, min: 0, max: 100 },
        { name: 'y', type: 'number', required: true, min: 0, max: 100 },
        { name: 'note', type: 'text', required: true },
      ],
    },
    {
      name: 'legend',
      type: 'array',
      maxRows: 5,
      admin: { description: 'The strip of cells below the image.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'text', required: true },
      ],
    },
  ],
}

export const StepperList: Block = {
  slug: 'stepperList',
  dbName: 'stp',
  labels: { singular: 'Stepper list', plural: 'Stepper lists' },
  fields: [
    ...sectionHeading,
    { name: 'lead', type: 'textarea' },
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      admin: { description: 'Clicking a step swaps the image beside it.' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'overlay', type: 'text' },
        { name: 'caption', type: 'text' },
      ],
    },
  ],
}

export const CycleStrip: Block = {
  slug: 'cycleStrip',
  dbName: 'cyc',
  labels: { singular: 'Cycle strip', plural: 'Cycle strips' },
  fields: [
    ...sectionHeading,
    {
      name: 'beats',
      type: 'array',
      minRows: 3,
      maxRows: 5,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
  ],
}

export const StateCards: Block = {
  slug: 'stateCards',
  dbName: 'stc',
  labels: { singular: 'State cards', plural: 'State cards' },
  fields: [
    {
      name: 'cards',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'overlay', type: 'text' },
        captureProvenance,
        { name: 'state', type: 'text', required: true, admin: { description: 'e.g. Nothing changed' } },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'dot',
          type: 'select',
          enumName: 'enum_stc_dot',
          defaultValue: 'neutral',
          options: [
            { label: 'Neutral', value: 'neutral' },
            { label: 'Good', value: 'good' },
            { label: 'Watch', value: 'watch' },
            { label: 'Alert', value: 'alert' },
          ],
        },
      ],
    },
  ],
}

export const OutputsBento: Block = {
  slug: 'outputsBento',
  dbName: 'bnt',
  labels: { singular: 'Outputs bento', plural: 'Outputs bentos' },
  fields: [
    ...sectionHeading,
    {
      name: 'outputs',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      admin: {
        description:
          'These must describe what THIS product produces. Do not copy another product\'s list.',
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'formats', type: 'text', required: true, admin: { description: 'e.g. GeoTIFF, or LAS, LAZ. Must match what is actually delivered.' } },
        {
          name: 'size',
          type: 'select',
          enumName: 'enum_bnt_size',
          defaultValue: 'small',
          options: [
            { label: 'Large (one third of the top row)', value: 'large' },
            { label: 'Small (one quarter of the bottom row)', value: 'small' },
          ],
        },
      ],
    },
  ],
}

export const TwoColumnLists: Block = {
  slug: 'twoColumnLists',
  dbName: 'tcl',
  labels: { singular: 'Two column lists', plural: 'Two column lists' },
  fields: [
    ...sectionHeading,
    {
      type: 'row',
      fields: [
        {
          name: 'left',
          type: 'group',
          fields: [
            { name: 'title', type: 'text', required: true, defaultValue: 'Settings that are yours' },
            {
              name: 'items',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'body', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          name: 'right',
          type: 'group',
          fields: [
            { name: 'title', type: 'text', required: true, defaultValue: 'Where this sits' },
            {
              name: 'items',
              type: 'array',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'body', type: 'text', required: true },
                { name: 'href', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

/* ══════════ UTILITY ══════════ */

export const PricingCards: Block = {
  slug: 'pricingCards',
  dbName: 'prc',
  labels: { singular: 'Pricing cards', plural: 'Pricing cards' },
  fields: [
    ...sectionHeading,
    {
      name: 'plans',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'basis', type: 'textarea', required: true, admin: { description: 'How it is priced and why.' } },
        {
          name: 'price',
          type: 'text',
          admin: { description: 'Leave empty until Birdscale approves a rate. An empty price renders as "Quoted".' },
        },
        { name: 'priceApproved', type: 'checkbox', defaultValue: false },
        {
          name: 'includes',
          type: 'array',
          maxRows: 5,
          fields: [{ name: 'item', type: 'text', required: true }],
        },
        { name: 'linkLabel', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

export const PricingEstimator: Block = {
  slug: 'pricingEstimator',
  dbName: 'est',
  labels: { singular: 'Pricing estimator', plural: 'Pricing estimators' },
  fields: [
    ...sectionHeading,
    {
      name: 'showFigures',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description:
          'Off until Birdscale approves the rates. Off shows the shape of the estimate and a "we will come back with the number" panel instead of rupee amounts.',
      },
    },
    {
      name: 'rates',
      type: 'group',
      admin: { condition: (_: any, s: any) => s?.showFigures },
      fields: [
        { name: 'platformPerSitePerMonth', type: 'number' },
        { name: 'capturePerVisit', type: 'number' },
        { name: 'taperPercentPerExtraSite', type: 'number', defaultValue: 2 },
      ],
    },
    { name: 'notAQuoteTitle', type: 'text', defaultValue: 'Not a quote' },
    {
      name: 'notAQuoteBody',
      type: 'textarea',
      defaultValue:
        'The estimator exists so a buyer can size the decision. The real figure comes back within one working day.',
    },
    ctaRow,
  ],
}

export const ContactForm: Block = {
  slug: 'contactForm',
  dbName: 'cxf',
  labels: { singular: 'Contact form', plural: 'Contact forms' },
  fields: [
    { name: 'heading', type: 'text', required: true, defaultValue: 'Fill up the form' },
    { name: 'lead', type: 'text' },
    {
      name: 'topics',
      type: 'array',
      minRows: 2,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'sectors',
      type: 'array',
      minRows: 2,
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'rail',
      type: 'array',
      maxRows: 4,
      admin: { description: 'The cards beside the form.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'rows',
          type: 'array',
          fields: [
            { name: 'key', type: 'text' },
            { name: 'value', type: 'text', required: true },
            { name: 'note', type: 'text' },
          ],
        },
      ],
    },
  ],
}

export const PostList: Block = {
  slug: 'postList',
  dbName: 'pls',
  labels: { singular: 'Post list', plural: 'Post lists' },
  fields: [
    ...sectionHeading,
    { name: 'showFilters', type: 'checkbox', defaultValue: true },
    { name: 'featureFirst', type: 'checkbox', defaultValue: true, admin: { description: 'Run the newest post full width.' } },
    { name: 'limit', type: 'number', defaultValue: 9 },
  ],
}

export const RichText: Block = {
  slug: 'richText',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [
    { name: 'width', type: 'select', defaultValue: 'prose', options: [
      { label: 'Reading width', value: 'prose' },
      { label: 'Full width', value: 'full' },
    ]},
    { name: 'content', type: 'richText' },
  ],
}

export const templateBlocks = [
  SplitHero, ProcessArticles, ComparisonTable, ModuleGrid, FigureGrid, StatsRow, CrossSell,
  AnnotatedVisual, StepperList, CycleStrip, StateCards, OutputsBento, TwoColumnLists,
  PricingCards, PricingEstimator, ContactForm, PostList, RichText,
]
