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

const pt = (point: string) => ({ point })
const upsert = async (payload: any, slug: string, data: any) => {
  const f = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })
  if (f.totalDocs > 0) await payload.update({ collection: 'pages', id: f.docs[0].id, data })
  else await payload.create({ collection: 'pages', data })
  payload.logger.info(`page: ${slug}`)
}
const crossSell = {
  blockType: 'crossSell', heading: 'Your site data works across Birdscale.',
  cards: [
    { product: 'Birdscale Build', chipLeft: 'Highway package 3', chipRight: 'Oct', body: 'Construction monitoring on a cycle, measured against the programme.', linkLabel: 'Explore Build', href: '/build' },
    { product: 'Birdscale Earth', chipLeft: 'Earth Restore', chipRight: '● live', body: 'Lakes, land, forest, waste and flood, on one dated baseline.', linkLabel: 'Explore Earth', href: '/earth' },
    { product: 'Carbon projects', chipLeft: '● dMRV', chipRight: '4/4 checks', body: 'Baseline captured, removal mapped, evidence pack ready.', linkLabel: 'Carbon projects', href: '/carbon' },
    { product: 'Expert services', chipLeft: '● Request a quote', chipRight: '', body: 'Surveys · Drone ops · Assets and BIM · Environment', linkLabel: 'Expert services', href: '/services' },
  ],
}

const run = async () => {
  const payload = await getPayload({ config })
  const faqs = await payload.find({ collection: 'faqs', limit: 30 })
  const faqIds = faqs.docs.map((d: any) => d.id)
  const faqBlock = { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds }
  const ctaBlock = { blockType: 'ctaBand', heading: 'Tell us about the site.', body: 'Two steps. The first one decides who reads this and how fast you hear back.', ctas: [{ label: 'Tell us about the site →', href: '/contact', style: 'primary' }] }

  /* ───────── LANDLORD ───────── */
  await upsert(payload, 'landlord', {
    title: 'Birdscale Landlord', slug: 'landlord',
    metaTitle: 'Birdscale Landlord · Your land, watched over',
    metaDescription: 'We survey and geofence your land, then you see it, protect it and improve it from the app, in English and Tamil.',
    layout: [
      { blockType: 'splitHero',
        heading: 'Your land, watched over wherever you are.',
        body: 'We survey and geofence your land, then you see it, protect it and improve it from the Birdscale Landlord app, in English and Tamil.',
        ctas: [{ label: '› Book my land survey', href: '/contact', style: 'primary' }, { label: 'Check my price', href: '/pricing', style: 'secondary' }],
        media: { overlay: 'The parcel from the air', provenance: 'placeholder' },
        stats: [
          { title: 'New construction inside the boundary.', meta: 'Dated photo, north-east corner' },
          { title: 'Monthly photographs delivered.', meta: 'Shared with two family members' },
          { title: 'Boundary matched against the record map.', meta: '4.2 acres confirmed' },
          { title: 'Biochar ordered from the app.', meta: 'Delivered to the north plot' },
        ],
      },
      { blockType: 'figureGrid',
        heading: 'What the owner actually sees.',
        figures: [
          { title: 'The parcel from the air', body: 'The whole holding in one frame, boundary legible against what surrounds it.', caption: 'Real capture · owner consent', provenance: 'placeholder', size: 'large' },
          { title: 'The boundary stone', body: 'Plain, chipped, easy to miss on the ground.', caption: 'Real capture', provenance: 'placeholder', size: 'small' },
          { title: 'The alert', body: 'Arriving on the phone, wherever the owner is.', caption: 'Real screen, real device', provenance: 'placeholder', size: 'small' },
          { title: 'Walking the line', body: 'The surveyor following the boundary with a handheld unit.', caption: 'Real capture', provenance: 'placeholder', size: 'wide' },
        ],
      },
      { blockType: 'processArticles',
        heading: 'Five steps. You are present for none of them.',
        articles: [
          { title: 'We survey the land', lead: 'You are not required to be there, or in the country.',
            points: ['Boundary walked and recorded','Checked against your documents','Survey report in your name'].map(pt),
            primary: { overlay: 'Surveyor walking the boundary', caption: 'Real capture', provenance: 'placeholder' },
            secondary: { overlay: 'The stone that marks it', caption: 'Real capture', provenance: 'placeholder' } },
          { title: 'The boundary becomes a geofence', lead: 'A line on a map you can actually see.',
            points: ['Your parcel drawn, to the surveyed line','Visible in the app in English and Tamil','Shareable with whoever you trust'].map(pt),
            primary: { overlay: 'The parcel drawn on the map', caption: 'Schematic', provenance: 'schematic' },
            secondary: { overlay: 'The fence over the land', caption: 'Schematic', provenance: 'schematic' } },
          { title: 'We watch it from above', lead: 'On a schedule, not when somebody remembers to look.',
            points: ['Repeat capture on a fixed schedule','Compared against the surveyed line','Clearing, construction and encroachment'].map(pt),
            primary: { overlay: 'The parcel flown again', caption: 'Real capture', provenance: 'placeholder' },
            secondary: { overlay: 'Change against the last visit', caption: 'Schematic', provenance: 'schematic' } },
          { title: 'You get told', lead: 'On your phone, in the language you read.',
            points: ['Alert with the capture attached','English and Tamil','Timestamped and held on file'].map(pt),
            primary: { overlay: 'The alert on the phone', caption: 'Real screen, real device', provenance: 'placeholder' },
            secondary: { overlay: 'What it refers to', caption: 'Real capture', provenance: 'placeholder' } },
          { title: 'You decide what to do', lead: 'With evidence, rather than with hearsay.',
            points: ['The full record, dated','Exportable for a lawyer or revenue officer','Ground support if you want it'].map(pt),
            primary: { overlay: 'The record, cycle by cycle', caption: 'Schematic', provenance: 'schematic' },
            secondary: { overlay: 'The owner, reading it', caption: 'Real capture', provenance: 'placeholder' } },
        ],
      },
      { blockType: 'comparisonTable',
        heading: 'Land you cannot see is land you cannot defend.',
        leftTitle: 'Without Birdscale Landlord', rightTitle: 'With Birdscale Landlord',
        rows: [
          { left: 'You hear about it from a neighbour, months after it happened.', right: 'An alert on your phone the same week, with a dated photo.' },
          { left: 'The boundary is whatever the last survey said, and nobody can find the paper.', right: 'A surveyed boundary and a geofence you can see on a map.' },
          { left: 'Checking on the land means a flight, a driver and three days off work.', right: 'Opening the app, from wherever you are, in English or Tamil.' },
          { left: 'If it goes to court, your proof is what people remember.', right: 'A dated image with coordinates, which your lawyer can use.' },
        ],
        footnote: 'Every line on the right is something the app does today. Nothing here depends on a court, a neighbour or a phone call to a cousin.',
      },
      { blockType: 'statementBand',
        heading: 'What we hold, and what you can take away.',
        tone: 'graphite',
        points: [
          { title: 'The survey is yours', body: 'The boundary map, the acreage and every capture belong to you. Download them, hand them to a lawyer, or take them to another provider.' },
          { title: 'Evidence that stands up', body: 'Every alert carries a dated image and coordinates. That is a different thing from a photograph on a phone, and it is meant to be.' },
          { title: 'Family, not just you', body: 'Alerts reach the people you nominate. If you are abroad, someone closer sees it at the same moment you do.' },
        ],
      },
      crossSell, faqBlock, ctaBlock,
    ],
  })

  /* ───────── LANDLORD APP (Figma: "1280w light") ───────── */
  await upsert(payload, 'landlord/app', {
    title: 'Landlord App', slug: 'landlord/app',
    metaTitle: 'The Birdscale Landlord app · Android and iOS',
    metaDescription: 'Your land in your pocket. A surveyed boundary, a capture on a schedule, and an alert when something crosses the line.',
    layout: [
      { blockType: 'annotatedVisual',
        heading: 'Your land in your pocket. Android and iOS, in English and Tamil.',
        ctas: [{ label: 'Book my land survey', href: '/contact', style: 'primary' }, { label: 'About Birdscale Landlord', href: '/landlord', style: 'secondary' }],
        viewLabel: 'MY LAND', viewCaption: 'The home screen',
        provenance: 'placeholder',
        pins: [
          { x: 18, y: 23, note: 'Your parcel, drawn to the surveyed boundary.' },
          { x: 70, y: 20, note: 'Language, English and Tamil on every screen.' },
          { x: 26, y: 60, note: 'Latest alert, with the capture attached.' },
          { x: 68, y: 55, note: 'Acreage, as measured on the ground.' },
          { x: 44, y: 80, note: 'Family, who else is seeing this.' },
        ],
        legend: [
          { title: 'Your parcel', body: 'Drawn to the surveyed boundary.' },
          { title: 'Language', body: 'English and Tamil, every screen.' },
          { title: 'Latest alert', body: 'What changed, with the capture.' },
          { title: 'Acreage', body: 'As measured on the ground.' },
          { title: 'Family', body: 'Who else is seeing this.' },
        ],
      },
      { blockType: 'stepperList',
        heading: 'What you see, in the order you meet it.',
        lead: 'So the app is built around that moment rather than around a dashboard. The notification opens straight onto the thing that changed, with the capture already loaded, and everything else is reachable from there rather than through a menu.',
        steps: [
          { question: 'Something changed.', answer: 'The alert, in English or Tamil, naming what and where.', overlay: 'The alert as it arrives', caption: 'Real screen, real device' },
          { question: 'Show me.', answer: 'The capture it refers to, already loaded.', overlay: 'The capture', caption: 'Real capture' },
          { question: 'Is that on my land?', answer: 'The surveyed boundary drawn over it, so the answer is a line rather than an opinion.', overlay: 'Boundary over capture', caption: 'Schematic' },
          { question: 'Has this happened before?', answer: 'Every cycle on the record, dated.', overlay: 'The record, cycle by cycle', caption: 'Schematic' },
        ],
      },
      { blockType: 'cycleStrip',
        heading: 'Every state the app can be in.',
        beats: [
          { title: 'Once, at the start', body: 'A surveyor walks your parcel against your documents. You are not required to be there, or in the country.' },
          { title: 'Your land is flown', body: 'On a schedule, whether or not anybody on the ground thought there was anything worth mentioning.' },
          { title: 'You get told', body: 'An alert with the capture attached, in English or Tamil, to you and whoever you nominated.' },
          { title: 'Nothing happens', body: 'And the app says so. A quiet cycle is still a cycle on the record.' },
        ],
      },
      { blockType: 'stateCards',
        cards: [
          { state: 'Survey pending', dot: 'neutral', overlay: 'Survey booked, not yet walked', provenance: 'placeholder', body: 'Booked but not yet walked. The app shows what is scheduled and when, rather than an empty map.' },
          { state: 'Nothing changed', dot: 'good', overlay: 'Quiet cycle, nothing to report', provenance: 'placeholder', body: 'The most common state, and the app says so plainly instead of manufacturing something to report.' },
          { state: 'Something changed', dot: 'watch', overlay: 'Change flagged with the capture', provenance: 'placeholder', body: 'Clearing, a track, material moved. Flagged with the capture, for you to judge.' },
          { state: 'Boundary crossed', dot: 'alert', overlay: 'Crossing alerted at once', provenance: 'placeholder', body: 'Something has crossed the surveyed line. The alert goes out immediately, not at the next cycle.' },
        ],
      },
      { blockType: 'outputsBento',
        heading: 'What you can take out.',
        outputs: [
          { title: 'Survey report', body: 'The boundary as walked, against your documents, in your name.', formats: 'PDF', size: 'large' },
          { title: 'Boundary and acreage', body: 'The surveyed parcel as a mapped polygon, with the area it encloses.', formats: 'GeoJSON, KML', size: 'large' },
          { title: 'Dated captures', body: 'Every cycle flown over your land, georeferenced and timestamped.', formats: 'JPEG, GeoTIFF', size: 'large' },
          { title: 'Alert history', body: 'What was flagged, when, and the frame that showed it.', formats: 'PDF, CSV', size: 'small' },
          { title: 'Evidence export', body: 'A dated image with coordinates, for a lawyer or revenue officer.', formats: 'PDF', size: 'small' },
          { title: 'Shared access', body: 'The same record, opened by the family members you nominate.', formats: 'In app', size: 'small' },
        ],
      },
      { blockType: 'twoColumnLists',
        heading: 'What you control, and what it connects to.',
        left: { title: 'Settings that are yours', items: [
          { title: 'Language', body: 'English or Tamil, switched per person rather than per account.' },
          { title: 'Who is alerted', body: 'Family members you nominate. Revoke any time.' },
          { title: 'Alert channel', body: 'App notification, WhatsApp, email, or all three.' },
          { title: 'Capture frequency', body: 'How often your land is flown.' },
          { title: 'Quiet months', body: 'Mute routine cycles but never a boundary crossing.' },
        ]},
        right: { title: 'Where the app sits', items: [
          { title: 'Land services', body: 'Survey, mutation help and ground support when you need a person there.', href: '/services' },
          { title: 'For NRIs', body: 'Built around owners who cannot visit.', href: '/landlord' },
          { title: 'For buyers', body: 'A surveyed boundary before money moves.', href: '/landlord' },
          { title: 'Birdscale Landlord', body: 'The survey, the geofence and the watching behind the app.', href: '/landlord' },
        ]},
      },
      faqBlock, ctaBlock,
    ],
  })

  payload.logger.info('landlord pages done')
  process.exit(0)
}
try { await run() } catch (e) { console.error('FAILED:', e); process.exit(1) }
