import { getPayload } from 'payload'
import config from './payload.config.js'

/* ──────────────────────────────────────────────────────────────
   Seeds overwrite pages by slug. Once Birdscale's team is editing in
   the admin, running this against their database destroys their work.
   So it refuses anything that does not look like a local database
   unless ALLOW_REMOTE_SEED=yes is set deliberately.
   ────────────────────────────────────────────────────────────── */
const uri = process.env.DATABASE_URI ?? ''
const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(uri) || /^postgres:\/\/[^@]*@?(localhost|127\.0\.0\.1)/.test(uri)
if (!isLocal && process.env.ALLOW_REMOTE_SEED !== 'yes') {
  console.error(
    '\nRefusing to seed: DATABASE_URI does not point at a local database.\n' +
    'This would overwrite pages that may have been edited in the admin.\n' +
    'If you are certain, re-run with ALLOW_REMOTE_SEED=yes\n',
  )
  process.exit(1)
}

const L = (label: string) => ({ label })
const upsert = async (payload: any, slug: string, data: any) => {
  const f = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })
  if (f.totalDocs > 0) await payload.update({ collection: 'pages', id: f.docs[0].id, data })
  else await payload.create({ collection: 'pages', data })
  payload.logger.info(`page: ${slug}`)
}
const para = (text: string) => ({
  type: 'paragraph', version: 1,
  children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }],
})
const h2 = (text: string) => ({
  type: 'heading', tag: 'h2', version: 1,
  children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }],
})
const doc = (nodes: any[]) => ({ root: { type: 'root', version: 1, format: '', indent: 0, direction: 'ltr', children: nodes } })

const run = async () => {
  const payload = await getPayload({ config })
  const faqs = await payload.find({ collection: 'faqs', limit: 30 })
  const faqIds = faqs.docs.map((d: any) => d.id)
  const faqBlock = { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds }
  const ctaBlock = { blockType: 'ctaBand', heading: 'Tell us about the site.', body: 'Two steps. The first one decides who reads this and how fast you hear back.', ctas: [{ label: 'Tell us about the site →', href: '/contact', style: 'primary' }] }

  /* ───────── PRICING ───────── */
  await upsert(payload, 'pricing', {
    title: 'Pricing', slug: 'pricing',
    metaTitle: 'Pricing · Birdscale',
    metaDescription: 'Priced three ways, because three different things are being sold.',
    layout: [
      { blockType: 'pricingCards',
        heading: 'Priced three ways, because three different things are being sold.',
        intro: 'Build is a subscription because a site is monitored continuously. Earth is packaged because a module has a defined scope. Landlord is by acre because that is the unit a landowner thinks in.',
        plans: [
          { name: 'Birdscale Build', basis: 'Per site, per month, plus GST. The site is captured and reported on a cycle, so the price follows the cycle rather than the job.', price: '', priceApproved: false,
            includes: ['Build 360, Build Safe and Build AI','Monthly capture and report pack','Start with one site, add more later'].map((item) => ({ item })),
            linkLabel: 'See what Build does', href: '/build' },
          { name: 'Birdscale Earth', basis: 'Per package, plus GST. Published where the scope is predictable, quoted where it is not, which for Earth means cities and whole catchments.', price: '', priceApproved: false,
            includes: ['Seven modules on one baseline','Published rates for a single site','Quoted for cities and catchments'].map((item) => ({ item })),
            linkLabel: 'See the seven modules', href: '/earth' },
          { name: 'Birdscale Landlord', basis: 'Per acre, per year. The rate is published and the same for everyone, because a landowner comparing quotes should not have to negotiate.', price: '', priceApproved: false,
            includes: ['Survey, geofence and monthly alerts','Land services ordered from the app','Estimate it below before you call'].map((item) => ({ item })),
            linkLabel: 'See what Landlord does', href: '/landlord' },
        ],
      },
      { blockType: 'pricingEstimator',
        heading: 'Work out roughly what it costs before you talk to anyone.',
        intro: 'Move the controls. Nothing here is a quote.',
        showFigures: false,
        notAQuoteTitle: 'Not a quote',
        notAQuoteBody: 'Rates have not been approved yet, so this page shows the shape of your requirement rather than a figure it cannot stand behind. The real number comes back within one working day.',
        ctas: [{ label: 'Get the real number', href: '/contact', style: 'primary' }, { label: 'Request a quote', href: '/contact', style: 'secondary' }],
      },
      faqBlock, ctaBlock,
    ],
  })

  /* ───────── CONTACT ───────── */
  await upsert(payload, 'contact', {
    title: 'Contact us', slug: 'contact',
    metaTitle: 'Contact us · Birdscale',
    metaDescription: 'Tell us about the site. Two steps, and you see who reads it before you send anything.',
    layout: [
      { blockType: 'hero',
        eyebrow: 'Contact us',
        heading: 'Tell us about',
        headingAccent: 'the site.',
        body: 'Two steps. The first one decides who reads this and how fast you hear back, and you see that before you send anything.',
      },
      { blockType: 'contactForm',
        heading: 'Fill up the form',
        lead: 'Step one is about the site. Nothing here identifies you yet.',
        topics: ['Birdscale Build, construction monitoring','Birdscale Earth, land, water and forest','Birdscale Landlord, survey, geofence and alerts','Carbon projects','Expert services, survey, drone, BIM','General, I want to know what Birdscale does','Something else'].map(L),
        sectors: ['Infrastructure and construction','Real estate and land development','Agriculture and plantation','Water resources and irrigation','Forestry and carbon','Mining and quarrying','Energy and utilities','Government or PSU','Individual landowner','Other'].map(L),
        rail: [
          { title: 'Get in touch', rows: [
            { key: 'Sales', value: 'sales@birdscale.com', note: 'Build, Landlord, Carbon and services.' },
            { key: 'Earth', value: 'earth@birdscale.com', note: 'Lakes, land, forest and flood modules.' },
            { key: 'Phone and WhatsApp', value: '[number to confirm]', note: 'Fastest for landowners. English or Tamil.' },
          ]},
          { title: 'Our offices', rows: [
            { key: 'Coimbatore', value: '[street address to confirm]', note: 'Coimbatore, Tamil Nadu' },
            { key: 'Chennai', value: '[street address to confirm]', note: 'Chennai, Tamil Nadu' },
            { key: 'Where we fly', value: 'Anywhere in India', note: 'DGCA-certified teams deploy nationally.' },
          ]},
          { title: 'What to expect', rows: [
            { value: 'A reply within one working day', note: 'From the team that owns that product, not a shared inbox.' },
            { value: 'A 30 minute call', note: 'You show us the site, we say what we would capture and how often.' },
            { value: 'An honest read on fit', note: 'If it is not something we do well, we say so on that call.' },
          ]},
        ],
      },
    ],
  })

  /* ───────── CARBON INTERNAL (structure only) ───────── */
  await upsert(payload, 'carbon/credits', {
    title: 'Carbon credits', slug: 'carbon/credits',
    metaTitle: 'Carbon credits · Birdscale',
    metaDescription: 'How a Birdscale carbon project is measured, cycle by cycle.',
    noIndex: true,
    layout: [
      { blockType: 'annotatedVisual',
        heading: 'Carbon credits, measured cycle by cycle.',
        ctas: [{ label: 'Talk to us', href: '/contact', style: 'primary' }],
        viewLabel: 'THE PROJECT VIEW', viewCaption: 'Content on this page is still to be read from Figma',
        provenance: 'placeholder',
        legend: [
          { title: 'Baseline', body: 'Pending the Figma read for this page.' },
          { title: 'Cycle', body: 'Pending the Figma read for this page.' },
          { title: 'Removal', body: 'Pending the Figma read for this page.' },
          { title: 'Evidence', body: 'Pending the Figma read for this page.' },
        ],
      },
      ctaBlock,
    ],
  })

  /* ───────── BLOG ───────── */
  await upsert(payload, 'resources/blog', {
    title: 'Field notes', slug: 'resources/blog',
    metaTitle: 'Field notes · Birdscale',
    metaDescription: 'What we learn on live sites, written up.',
    layout: [
      { blockType: 'hero', eyebrow: 'Resources', heading: 'Field notes from', headingAccent: 'live sites.', body: 'What we learn measuring land, water and construction, written up for the people who have to act on it.' },
      { blockType: 'postList', heading: 'Latest', featureFirst: true, limit: 9 },
      ctaBlock,
    ],
  })

  // topic + author + one real post
  const topicName = 'Field notes'
  let topic = (await payload.find({ collection: 'topics', where: { slug: { equals: 'field-notes' } }, limit: 1 })).docs[0]
  if (!topic) topic = await payload.create({ collection: 'topics', data: { name: topicName, slug: 'field-notes' } })

  let author = (await payload.find({ collection: 'authors', where: { name: { equals: 'Author to confirm' } }, limit: 1 })).docs[0]
  if (!author) author = await payload.create({ collection: 'authors', data: { name: 'Author to confirm', role: 'Birdscale', bio: 'Replace with a real named author before publishing.' } })

  const postSlug = 'protecting-land-from-encroachment'
  const body = doc([
    para('Most owners find out about encroachment late. Not because nobody noticed, but because noticing is somebody else’s job and that somebody has their own land to look after.'),
    h2('A document is not a boundary'),
    para('A sale deed records a transaction. It does not tell you where the line sits on the ground today, and it will not tell you when something crosses it. The gap between what the paper says and what the ground shows is where most disputes live.'),
    h2('What a surveyed boundary gives you'),
    para('A surveyed boundary is a line someone walked, recorded against your documents, and held. Once it exists, a capture from above can be compared against it, and the comparison is a measurement rather than an opinion.'),
    h2('Capture every cycle, not every crisis'),
    para('The value is in the rhythm. A quiet cycle is information too: it tells you that for that month, nothing crossed the line. A record made only when somebody is already worried is a record with holes in exactly the places you will later need it.'),
    h2('What to do before you need it'),
    para('Get the boundary surveyed while nothing is in dispute. Establish the dated baseline. Nominate the people who should see alerts. All of it is cheaper and far less fraught before there is an argument than after one.'),
  ])

  const existing = await payload.find({ collection: 'posts', where: { slug: { equals: postSlug } }, limit: 1 })
  const postData = {
    title: 'Protecting land from encroachment',
    slug: postSlug,
    excerpt: 'What a surveyed boundary gives you that a document does not, and why the rhythm of capture matters more than the resolution.',
    topic: topic.id,
    author: author.id,
    publishedOn: new Date('2026-11-10').toISOString(),
    body,
    disclaimer: 'This is general information, not legal advice. Speak to a lawyer about your own matter.',
    _status: 'published',
  } as any
  if (existing.totalDocs > 0) await payload.update({ collection: 'posts', id: existing.docs[0].id, data: postData })
  else await payload.create({ collection: 'posts', data: postData })
  payload.logger.info('post seeded')

  payload.logger.info('all pages done')
  process.exit(0)
}
try { await run() } catch (e) { console.error('FAILED:', e); process.exit(1) }
