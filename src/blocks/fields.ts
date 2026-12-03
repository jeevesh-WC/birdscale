import type { Field } from 'payload'

/** A link that can point at an internal page or an external URL. */
export const linkField = (name = 'link', label = 'Link'): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'type',
      type: 'radio',
      defaultValue: 'internal',
      options: [
        { label: 'A page on this site', value: 'internal' },
        { label: 'An external URL', value: 'external' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      admin: { condition: (_, s) => s?.type === 'internal' },
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, s) => s?.type === 'external',
        description: 'Include https://',
      },
    },
  ],
})

/** Repeating list of links, used for CTA rows. */
export const ctaRow: Field = {
  name: 'ctas',
  label: 'Buttons',
  type: 'array',
  maxRows: 3,
  admin: { description: 'At most three. The first is the primary button.' },
  fields: [
    { name: 'label', type: 'text', required: true },
    { name: 'href', type: 'text', required: true, admin: { description: 'e.g. /contact' } },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'primary',
      options: [
        { label: 'Primary (filled)', value: 'primary' },
        { label: 'Secondary (outlined)', value: 'secondary' },
        /* The three filled tones on the final CTA band, from Figma 6:10. */
        { label: 'Sky (demo)', value: 'sky' },
        { label: 'Ink (quote)', value: 'ink' },
        { label: 'Signal (WhatsApp)', value: 'signal' },
      ],
    },
  ],
}

/** Every image on this site must declare whether it is a real capture. */
export const captureProvenance: Field = {
  name: 'provenance',
  enumName: 'enum_provenance',
  label: 'What is this image?',
  type: 'select',
  required: true,
  defaultValue: 'placeholder',
  options: [
    { label: 'Real capture', value: 'real' },
    { label: 'Real capture, owner consent on file', value: 'real-consent' },
    { label: 'Real screen, real device', value: 'real-screen' },
    { label: 'Schematic (drawn, not photographed)', value: 'schematic' },
    { label: 'Placeholder (do not publish)', value: 'placeholder' },
  ],
  admin: {
    description:
      'The site claims "Real outputs, not renders". Anything marked Placeholder is blocked from publishing.',
  },
}

export const sectionHeading: Field[] = [
  { name: 'eyebrow', type: 'text', admin: { description: 'Small label above the heading. Optional.' } },
  { name: 'heading', type: 'text', required: true },
  { name: 'intro', type: 'textarea', admin: { description: 'One or two sentences. Optional.' } },
]
