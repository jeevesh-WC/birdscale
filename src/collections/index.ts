import { forwardToZoho } from '../lib/zoho'
import type { CollectionConfig } from 'payload'
import { allBlocks } from '../blocks'
import { captureProvenance } from '../blocks/fields'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email', group: 'Admin' },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      options: [
        { label: 'Editor', value: 'editor' },
        { label: 'Admin', value: 'admin' },
      ],
    },
  ],
}

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content' },
  upload: {
    imageSizes: [
      { name: 'thumb', width: 400, height: undefined, position: 'centre' },
      { name: 'card', width: 768, height: undefined, position: 'centre' },
      { name: 'wide', width: 1600, height: undefined, position: 'centre' },
    ],
    mimeTypes: ['image/*', 'video/mp4'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description:
          'Describe what changed or what is visible, not just what the thing is. A screen reader user should get the same point a sighted user gets.',
      },
    },
    captureProvenance,
    {
      name: 'credit',
      type: 'text',
      admin: { description: 'Site or owner, where permission is on file.' },
    },
    { name: 'capturedOn', type: 'date', admin: { description: 'The date on the capture, not the upload date.' } },
  ],
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'slug', '_status', 'updatedAt'] },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Use home for the homepage. Otherwise e.g. build/progress' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [{ name: 'layout', type: 'blocks', blocks: allBlocks, admin: { initCollapsed: true } }],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'metaTitle', type: 'text', maxLength: 60 },
            { name: 'metaDescription', type: 'textarea', maxLength: 160 },
            { name: 'ogImage', type: 'upload', relationTo: 'media' },
            { name: 'noIndex', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
  ],
}

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  admin: {
    useAsTitle: 'question',
    group: 'Content',
    defaultColumns: ['question', 'topic', 'answered'],
    description: 'Write an answer once. Any page can use it.',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', admin: { description: 'Leave empty only while it is genuinely unanswered. Unanswered questions are hidden on the live site rather than shown blank.' } },
    {
      name: 'topic',
      type: 'select',
      options: ['Build', 'Earth', 'Landlord', 'Carbon', 'Services', 'Pricing', 'General'].map((v) => ({ label: v, value: v.toLowerCase() })),
      required: true,
    },
    {
      name: 'answered',
      type: 'checkbox',
      admin: { readOnly: true, description: 'Set automatically from whether the answer is filled in.' },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => ({ ...data, answered: Boolean(data?.answer && String(data.answer).trim().length > 0) }),
    ],
  },
}

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    useAsTitle: 'name',
    group: 'Leads',
    defaultColumns: ['name', 'organisation', 'topic', 'createdAt'],
  },
  access: { read: ({ req }) => Boolean(req.user), create: () => true, update: () => false, delete: ({ req }) => Boolean(req.user) },
  hooks: {
    /* Saved first, forwarded second. The row in Payload is the record; Zoho is
       the convenience. A Zoho outage must never lose an enquiry, and never
       block the visitor's response. */
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return doc
        void forwardToZoho(doc as any, req.payload.logger)
        return doc
      },
    ],
  },
  fields: [
    { name: 'topic', type: 'text' },
    { name: 'sector', type: 'text' },
    { name: 'state', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'organisation', type: 'text' },
    { name: 'role', type: 'text' },
    { name: 'source', type: 'text', admin: { description: 'Which page the form was on.' } },
  ],
}


export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: { useAsTitle: 'name', group: 'Content' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text' },
    { name: 'bio', type: 'textarea' },
    { name: 'photo', type: 'upload', relationTo: 'media' },
  ],
}

export const Topics: CollectionConfig = {
  slug: 'topics',
  admin: { useAsTitle: 'name', group: 'Content' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
  ],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'topic', 'publishedOn', '_status'],
  },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', type: 'textarea', maxLength: 220 },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'topic', type: 'relationship', relationTo: 'topics' },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
      admin: { description: 'A real person. Do not publish under a team byline.' },
    },
    { name: 'publishedOn', type: 'date' },
    { name: 'readingMinutes', type: 'number', admin: { readOnly: true } },
    { name: 'body', type: 'richText' },
    {
      name: 'disclaimer',
      type: 'text',
      admin: { description: 'e.g. the not-legal-advice note on land articles.' },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        const words = JSON.stringify(data?.body ?? '').split(/\s+/).length
        return { ...data, readingMinutes: Math.max(1, Math.round(words / 220)) }
      },
    ],
  },
}

export const collections = [Users, Media, Pages, Posts, Authors, Topics, Faqs, Enquiries]
