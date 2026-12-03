/* Pages the navigation and footer link to that had never been built.
 *
 * None of these exist in the Figma file, so the layouts here are composed from
 * the same blocks and tokens as the designed pages rather than invented anew.
 *
 * Where Birdscale have not supplied the content, the page says so plainly
 * instead of carrying filler. A visitor is better served by an honest short
 * page than by paragraphs that assert things nobody has checked.
 */
import { getPayload } from 'payload'
import config from './payload.config.js'
import { htmlToLexical } from './lib/html-to-lexical.js'

const uri = process.env.DATABASE_URI ?? ''
const isLocal = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(uri) || /^postgres:\/\/[^@]*@?(localhost|127\.0\.0\.1)/.test(uri)
if (!isLocal && process.env.ALLOW_REMOTE_SEED !== 'yes') {
  console.error('\nRefusing to seed: DATABASE_URI does not point at a local database.\n' +
    'This would overwrite pages that may have been edited in the admin.\n' +
    'If you are certain, re-run with ALLOW_REMOTE_SEED=yes\n')
  process.exit(1)
}

const upsert = async (payload: any, slug: string, data: any) => {
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })
  if (found.docs.length) {
    await payload.update({ collection: 'pages', id: found.docs[0].id, data: { ...data, slug } })
  } else {
    await payload.create({ collection: 'pages', data: { ...data, slug } })
  }
  payload.logger.info(`page: ${slug}`)
}

const cta = {
  blockType: 'ctaBand',
  heading: 'Start with one site.',
  body: 'Tell us what you are working on. We reply within one working day.',
  ctas: [
    { label: 'Request a demo', href: '/contact', style: 'sky' },
    { label: 'Request a quote', href: '/contact', style: 'ink' },
    { label: 'WhatsApp us', href: '/contact', style: 'signal' },
  ],
}

/* A page whose content Birdscale still owe us. It renders as a real page with
   a real heading, and says what is missing rather than padding. */
const awaiting = (slug: string, title: string, lead: string, note: string) => ({
  slug,
  title,
  metaTitle: `${title} · Birdscale`,
  metaDescription: lead,
  /* kept out of search until there is something worth indexing */
  noIndex: true,
  layout: [
    { blockType: 'hero', eyebrow: 'Birdscale', heading: title, body: lead },
    {
      blockType: 'richText',
      width: 'prose',
      content: htmlToLexical(`<p>${note}</p><p>If you need this now, <a href="/contact/">tell us what you are looking for</a> and we will send it to you directly.</p>`),
    },
    cta,
  ],
})

/* A legal page. The text has to come from Birdscale's counsel: an invented
   privacy policy is worse than none, and under the DPDP Act it is a liability.
   The page exists so the footer link resolves, and says exactly that. */
const legal = (slug: string, title: string) => ({
  slug: `legal/${slug}`,
  title,
  metaTitle: `${title} · Birdscale`,
  noIndex: true,
  layout: [
    { blockType: 'hero', eyebrow: 'Legal', heading: title },
    {
      blockType: 'richText',
      width: 'prose',
      content: htmlToLexical('<p>This document is being prepared with Birdscale’s legal counsel and ' +
        'is not published yet.</p>' +
        '<p>We would rather show nothing here than publish wording that has not ' +
        'been reviewed. For anything you need in the meantime, write to ' +
        '<a href="mailto:sales@birdscale.com">sales@birdscale.com</a> and ask.</p>'),
    },
  ],
})
const run = async () => {
  const payload = await getPayload({ config })
  const faqs = await payload.find({ collection: 'faqs', limit: 30 })
  const faqIds = faqs.docs.map((d: any) => d.id)

  const pages = [
] = [
  /* ───────── ABOUT ───────── */
  {
    slug: 'about',
    title: 'About Birdscale',
    metaTitle: 'About · Birdscale',
    metaDescription: 'A geospatial intelligence company working across construction, land and water in Tamil Nadu and beyond.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'About',
        heading: 'We measure what everyone else estimates.',
        body: 'Birdscale captures sites from orbit to the ground and turns what comes back into decisions, with the evidence attached.',
      },
      {
        blockType: 'statementBand',
        heading: 'How we work.',
        intro: 'Three habits that decide whether a measurement is worth anything.',
        tone: 'mint',
        points: [
          { title: 'Same path, every cycle', body: 'A comparison only means something when the camera did not move.' },
          { title: 'Traceable to the frame', body: 'Every number links back to the capture it came from, with its date.' },
          { title: 'Yours to take', body: 'The captures, the measurements and the packs belong to you.' },
        ],
      },
      {
        blockType: 'richText',
        width: 'prose',
        content: htmlToLexical('<h2>Where we are</h2>' +
          '<p>Coimbatore and Chennai, working across Tamil Nadu and the wider country.</p>' +
          '<h2>The team</h2>' +
          '<p>Team profiles are being written. If you want to know who would be on ' +
          'your project, <a href="/contact/">ask us</a> and we will tell you.</p>'),
      },
      cta,
    ],
  },

  /* ───────── INDUSTRIES HUB ───────── */
  {
    slug: 'industries',
    title: 'Industries',
    metaTitle: 'Industries · Birdscale',
    metaDescription: 'What Birdscale does on construction sites, on land and water, and for landowners.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Industries',
        heading: 'Pick the kind of site you look after.',
        body: 'The capture is the same. What it is measured against is not.',
      },
      {
        blockType: 'twoPanels',
        heading: 'Where Birdscale is already working.',
        intro: 'Each links through to the product that covers it.',
        left: {
          title: 'Built environment',
          titleAccent: 'Progress you can submit.',
          items: [
            { title: 'Highways and metro', body: 'Measured progress by chainage, against the programme.', href: '/build/progress' },
            { title: 'Apartments and towers', body: 'Floor-by-floor completion, verified quantities.', href: '/build' },
            { title: 'Data centres and plants', body: 'Deviation against the model, from the same flight.', href: '/build' },
            { title: 'Villas and homes', body: 'A monthly record your client can read without a visit.', href: '/build/progress' },
          ],
          ctas: [{ label: 'Explore Build', href: '/build', style: 'primary' }],
        },
        right: {
          title: 'Land and water',
          titleAccent: 'Change, measured by cycle.',
          items: [
            { title: 'Lakes and wetlands', body: 'Restoration tracked acre by acre against a dated baseline.', href: '/earth/restore' },
            { title: 'Degraded land', body: 'Invasive cover mapped, cleared and re-measured.', href: '/earth' },
            { title: 'Waste and flood', body: 'City assets watched on the same record.', href: '/earth' },
            { title: 'Landowners', body: 'Boundary, geofence and alerts, in English and Tamil.', href: '/landlord' },
          ],
          ctas: [{ label: 'Explore Earth', href: '/earth', style: 'primary' }],
        },
      },
      { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds },
      cta,
    ],
  },

  /* ───────── RESOURCES HUB ───────── */
  {
    slug: 'resources',
    title: 'Resources',
    metaTitle: 'Resources · Birdscale',
    metaDescription: 'Sample reports, guides and field notes, available without a form.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'Resources',
        heading: 'What we actually hand over.',
        body: 'Sample packs, guides and field notes. No form in the way.',
      },
      {
        blockType: 'resourceCards',
        heading: 'Guides and sample reports.',
        intro: 'The documents a client receives, as they receive them.',
        cards: [
          { kicker: 'Sample', title: 'Build Safe monthly pack', body: 'The submittable document, as a client receives it.', href: '/resources/build-safe-pack' },
          { kicker: 'Guide', title: 'Protecting land from encroachment', body: 'What a surveyed boundary gives you that a document does not.', href: '/resources/blog/protecting-land-from-encroachment' },
          { kicker: 'Sample', title: 'Lake restoration dMRV extract', body: 'Baseline against cycle, as a funder reads it.', href: '/resources/dmrv-extract' },
        ],
      },
      { blockType: 'postList', heading: 'Field notes', featureFirst: true, limit: 9 },
      cta,
    ],
  },

  /* ───────── HOW IT WORKS ───────── */
  {
    slug: 'how-it-works',
    title: 'How it works',
    metaTitle: 'How it works · Birdscale',
    metaDescription: 'From capture to decision: what happens between a flight and a number you can act on.',
    layout: [
      {
        blockType: 'hero',
        eyebrow: 'How it works',
        heading: 'From capture to decision.',
        body: 'Four steps between a sensor and a number somebody can act on.',
      },
      {
        blockType: 'processSteps',
        steps: [
          { kicker: 'Data in', title: 'Every sensor', body: 'Drone, satellite, 360°, LiDAR, thermal, field data or your own.' },
          { kicker: 'ML models', title: 'Models that see', body: 'Detection, change, pattern and trend models.' },
          { kicker: 'Vector data', title: 'Pixels to facts', body: 'Boundaries, objects, areas, volumes, change over time.' },
          { kicker: 'Decisions', title: 'AI that decides', body: 'Build AI for construction, Earth AI for Earth systems.' },
        ],
      },
      {
        blockType: 'richText',
        width: 'prose',
        content: htmlToLexical('<h2>Services are optional</h2>' +
          '<p>Run Build or Earth on your own data, or on another vendor’s capture. ' +
          'Or let our team fly, scan and survey for you. The platform does not ' +
          'care who held the camera, only that the path was the same.</p>'),
      },
      { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds },
      cta,
    ],
  },

  /* ───────── CONTENT BIRDSCALE STILL OWE US ───────── */
  awaiting('careers', 'Careers',
    'Open roles at Birdscale, in Coimbatore and Chennai.',
    'There are no roles posted here yet.'),

  awaiting('careers/pilots', 'Become a pilot',
    'Fly for Birdscale as a DGCA-certified drone pilot.',
    'The pilot programme details are being written up.'),

  awaiting('partners', 'Partners',
    'Organisations Birdscale works alongside.',
    'Our partners have not yet given written permission for their names and marks to appear here, so the page is deliberately empty rather than presumptuous.'),

  awaiting('resources/media', 'Media coverage',
    'Birdscale in the press.',
    'Coverage is being collected. Links will appear here once we have permission to republish them.'),

  awaiting('social-impact', 'Social impact',
    'Restoration, water and land work with a public benefit.',
    'This page is being written. The lake restoration work is the clearest example so far, and it is covered under Earth Restore.'),

  awaiting('resources/build-safe-pack', 'Build Safe monthly pack',
    'The submittable monthly document, as a client receives it.',
    'The sample pack is being anonymised before it goes up, because the real one carries a client’s site data.'),

  awaiting('resources/dmrv-extract', 'Lake restoration dMRV extract',
    'Baseline against cycle, as a funder reads it.',
    'The extract is being anonymised before it goes up.'),

  awaiting('earth/periyanayagi-amman-lake', 'Periyanayagi Amman Lake',
    'Restoration tracked acre by acre, from a dated baseline.',
    'The live dashboard for this lake is being prepared for public viewing. The restoration work itself is covered under Earth Restore.'),

  awaiting('services/drone-operations', 'Drone operations',
    'Pilots, drone-in-a-box, DGCA permissions and training.',
    'This service page is being written. The overview covers what is offered.'),

  awaiting('services/assets-bim', 'Assets and BIM',
    'Scan-to-BIM, as-builts, digital twins and GIS.',
    'This service page is being written. The overview covers what is offered.'),

  awaiting('services/environment', 'Environment and climate',
    'EIA, monitoring, biodiversity, dMRV and ESG.',
    'This service page is being written. The overview covers what is offered.'),

  /* ───────── LEGAL ───────── */
  legal('privacy', 'Privacy Policy'),
  legal('terms', 'Terms of Service'),
  legal('cookies', 'Cookie policy'),
  legal('security', 'Security'),
  legal('data', 'Data ownership and use'),
  legal('dgca', 'DGCA compliance'),
  ]
  for (const p of pages) {
    const { slug, ...rest } = p as any
    await upsert(payload, slug, rest)
  }
  payload.logger.info('seed-pages6 complete')
  process.exit(0)
}

try { await run() } catch (e) { console.error('FAILED:', e); process.exit(1) }
