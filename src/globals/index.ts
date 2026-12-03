import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  fields: [
    {
      name: 'announcement',
      type: 'group',
      label: 'Announcement bar',
      admin: { description: 'The strip above the header. Appears on every page.' },
      fields: [
        { name: 'show', type: 'checkbox', defaultValue: true },
        { name: 'text', type: 'text', maxLength: 110 },
        { name: 'linkLabel', type: 'text', defaultValue: 'See it' },
        { name: 'href', type: 'text' },
      ],
    },
    { name: 'siteName', type: 'text', defaultValue: 'Birdscale' },
    { name: 'defaultMetaDescription', type: 'textarea', maxLength: 160 },
  ],
}

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Header navigation',
  admin: { group: 'Site' },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 7,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text' },
        {
          name: 'children',
          type: 'array',
          admin: { description: 'Leave empty for a plain link rather than a dropdown.' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'description', type: 'text' },
            { name: 'href', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'actions',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
        {
          name: 'style',
          type: 'select',
          defaultValue: 'quiet',
          options: [
            { label: 'Quiet link', value: 'quiet' },
            { label: 'Outlined', value: 'outlined' },
            { label: 'Filled', value: 'filled' },
          ],
        },
      ],
    },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Site' },
  fields: [
    { name: 'blurb', type: 'textarea' },
    {
      name: 'columns',
      type: 'array',
      maxRows: 5,
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            /* Optional: Figma shows some footer entries as plain text, such as
               the office line and a note that is not yet a page. */
            { name: 'href', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'offices',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'city', type: 'text', required: true },
        { name: 'address', type: 'textarea' },
      ],
    },
    {
      name: 'contacts',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    { name: 'legalLine', type: 'text' },
    {
      name: 'policyLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}

export const globals = [SiteSettings, Navigation, Footer]
