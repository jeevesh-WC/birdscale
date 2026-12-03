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


const P = (label: string) => ({ label })
const pt = (point: string) => ({ point })

const upsert = async (payload: any, slug: string, data: any) => {
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1 })
  if (found.totalDocs > 0) await payload.update({ collection: 'pages', id: found.docs[0].id, data })
  else await payload.create({ collection: 'pages', data })
  payload.logger.info(`page: ${slug}`)
}

const crossSell = {
  blockType: 'crossSell',
  heading: 'Your site data works across Birdscale.',
  cards: [
    { product: 'Birdscale Build', chipLeft: 'Highway package 3', chipRight: 'Oct', body: 'Construction monitoring on a cycle, measured against the programme.', linkLabel: 'Explore Build', href: '/build' },
    { product: 'Birdscale Earth', chipLeft: 'Earth Restore', chipRight: '● live', body: 'Lakes, land, forest, waste and flood, on one dated baseline.', linkLabel: 'Explore Earth', href: '/earth' },
    { product: 'Carbon projects', chipLeft: '● dMRV', chipRight: '4/4 checks', body: 'Baseline captured, removal mapped, evidence pack ready.', linkLabel: 'Carbon projects', href: '/carbon' },
    { product: 'Expert services', chipLeft: '● Request a quote', chipRight: '', body: 'Surveys · Drone ops · Assets and BIM · Environment', linkLabel: 'Expert services', href: '/services' },
  ],
}

const specStats = (stats: [string, string][]) => ({
  blockType: 'statsRow',
  stats: stats.map(([value, label]) => ({ value, label, approved: true })),
})

const run = async () => {
  const payload = await getPayload({ config })
  const faqs = await payload.find({ collection: 'faqs', limit: 30 })
  const faqIds = faqs.docs.map((d: any) => d.id)
  const faqBlock = { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds }
  const ctaBlock = {
    blockType: 'ctaBand',
    heading: 'Tell us about the site.',
    body: 'Two steps. The first one decides who reads this and how fast you hear back.',
    ctas: [{ label: 'Tell us about the site →', href: '/contact', style: 'primary' }],
  }

  /* ───────── BUILD OVERVIEW ───────── */
  await upsert(payload, 'build', {
    title: 'Birdscale Build', slug: 'build',
    metaTitle: 'Birdscale Build · Construction monitoring',
    metaDescription: 'Know the true state of every site, every month. Measured progress, verified quantities and finish-date forecasts.',
    layout: [
      { blockType: 'splitHero',
        eyebrow: 'Birdscale Build · Build 360 · Build Safe · Build AI',
        heading: 'Know the true state of every site, every month.',
        body: 'Drone, 360° and LiDAR captures turned into measured progress, verified quantities and finish-date forecasts. Your engineer, client and authority read the same number.',
        ctas: [
          { label: 'Request a demo', href: '/contact', style: 'primary' },
          { label: 'See a sample report', href: '/resources', style: 'secondary' },
        ],
        media: { overlay: 'app.birdscale.* / build', provenance: 'placeholder' },
        stats: [
          { title: 'Physical progress 62.4%', meta: '−3.1 pts against plan' },
          { title: 'Forecast finish +18 d', meta: 'Build AI, from measured completion' },
          { title: 'Highway package 3', meta: 'Ch 0 to 20 km' },
        ],
      },
      { blockType: 'figureGrid',
        heading: 'What a capture actually looks like.',
        figures: [
          { title: 'The package from the air', body: 'One flight, the whole site, the same path every cycle.', caption: 'Real capture · client permission', provenance: 'placeholder', size: 'large' },
          { title: 'On the pad', body: 'Aircraft before take-off.', caption: 'Real capture', provenance: 'placeholder', size: 'small' },
          { title: 'Interior', body: '360° walkthrough.', caption: 'Real capture', provenance: 'placeholder', size: 'small' },
          { title: 'The cut face', body: 'Earthwork with the level line visible.', caption: 'Real capture', provenance: 'placeholder', size: 'wide' },
        ],
      },
      { blockType: 'processArticles',
        heading: 'One capture, five days, a decision.',
        intro: 'Then it happens again next month, and the record builds itself.',
        articles: [
          { title: 'We fly the site', lead: 'Your date, your access. Our pilots or your own team.',
            points: ['Drone for the whole package','360° walkthrough for interiors','Fixed cameras where the site needs them'].map(pt),
            primary: { overlay: 'The aircraft on the pad', caption: 'Real capture', provenance: 'placeholder' },
            secondary: { overlay: 'Point cloud of the corridor', caption: 'Real output', provenance: 'placeholder' } },
          { title: 'The AI reads it', lead: 'Detection, change and deviation models run on the capture, not on a form somebody filled in.',
            points: ['Completion by activity, floor or chainage','Volumes from the surface itself','Breaches and deviations, each with a location'].map(pt),
            primary: { overlay: 'The model reading a frame', caption: 'Schematic', provenance: 'schematic' },
            secondary: { overlay: 'Classified layers over the site', caption: 'Schematic', provenance: 'schematic' } },
          { title: 'The pack lands', lead: 'Submittable as it stands, on the same day each cycle.',
            points: ['Progress against the programme','Quantities both sides can read','Every figure traceable to its frame'].map(pt),
            primary: { overlay: 'The monthly pack', caption: 'Real output', provenance: 'placeholder' },
            secondary: { overlay: 'The frame behind a number', caption: 'Real capture', provenance: 'placeholder' } },
        ],
      },
      specStats([['2 cm','Per pixel, ground sample distance'],['±5 cm','Volume accuracy, measured'],['Day 5','Capture to delivered pack'],['24','Detection classes on a site']]),
      { blockType: 'comparisonTable',
        heading: 'What changes when the record measures itself.',
        leftTitle: 'How it is done now', rightTitle: 'How it is done here',
        rows: [
          { leftTitle: 'A site visit', left: 'Someone drives out, walks the works and writes it up from memory and a phone camera.', rightTitle: 'A capture on a schedule', right: 'The site records itself on a fixed path, whether or not anyone was free that week.' },
          { leftTitle: 'A percentage somebody reported', left: 'Progress is whatever the contractor claims it is, and nobody has the means to check it.', rightTitle: 'A measured number', right: 'Progress against the programme, by activity and by location, on the same basis every cycle.' },
          { leftTitle: 'A resurvey to settle a bill', left: 'Quantities are disputed, so a second survey is commissioned to argue with the first.', rightTitle: 'A quantity both sides read', right: 'Volumes from the capture, to about ±5 cm, the same figure for the contractor and the consultant.' },
          { leftTitle: 'A folder of photographs', left: 'Thousands of frames nobody can search, tied to no plan and no date you can trust.', rightTitle: 'A searchable record', right: 'Every frame located, dated and tied to the plan, so a question takes a minute rather than a week.' },
        ],
      },
      { blockType: 'moduleGrid',
        heading: 'Five capabilities, one site record.',
        modules: [
          { name: 'Build 360', body: 'The capture itself: drone, 360° and the monthly pack built from them.', href: '/build/progress', status: 'live' },
          { name: 'Build Progress', body: 'Measured completion per activity, floor or chainage, against the programme.', href: '/build/progress', status: 'live' },
          { name: 'Build Safe', body: 'Reads the same captures for breaches rather than for completion.', href: '/build/progress', status: 'live' },
          { name: 'Build Quality', body: 'Deviation against the model, from the same flight.', href: '/build/progress', status: 'live' },
          { name: 'Build Assets', body: 'Asset register and condition, on the same site record.', href: '/build/progress', status: 'live' },
        ],
      },
      crossSell, faqBlock, ctaBlock,
    ],
  })

  /* ───────── BUILD INTERNAL ───────── */
  await upsert(payload, 'build/progress', {
    title: 'Build Progress', slug: 'build/progress',
    metaTitle: 'Build Progress · Birdscale Build',
    metaDescription: 'Know exactly how much is built, by activity, floor or chainage.',
    layout: [
      { blockType: 'annotatedVisual',
        heading: 'Know exactly how much is built, by activity, floor or chainage.',
        ctas: [
          { label: 'See it on my site', href: '/contact', style: 'primary' },
          { label: 'About Birdscale Build', href: '/build', style: 'secondary' },
        ],
        viewLabel: 'THE PROGRESS VIEW', viewCaption: 'What you land on when you open a site',
        provenance: 'placeholder',
        pins: [
          { x: 14, y: 24, note: 'Portfolio list, every site sorted by variance.' },
          { x: 63, y: 19, note: 'Cycle selector, any month back to the baseline.' },
          { x: 22, y: 66, note: 'The capture with planned geometry laid over it.' },
          { x: 74, y: 58, note: 'Variance, measured against planned, in your unit.' },
          { x: 45, y: 81, note: 'Forecast finish, and what moved it.' },
        ],
        legend: [
          { title: 'Activity list', body: 'Each activity measured against its own plan.' },
          { title: 'Cycle selector', body: 'Any month back to the baseline.' },
          { title: 'Site view', body: 'The capture, with planned geometry over it.' },
          { title: 'Variance', body: 'Measured against planned, in your unit.' },
          { title: 'Forecast', body: 'The finish date, and what moved it.' },
        ],
      },
      { blockType: 'stepperList',
        heading: 'What you see, in the order you meet it.',
        lead: 'Progress opens on a portfolio list, not on a map. Most people arrive wanting to know which of their sites needs them today, so the first screen answers that and everything deeper is one click from it.',
        steps: [
          { question: 'Which site needs me today?', answer: 'Every package on one basis, sorted by variance. Not a map, a ranked list.', overlay: 'Portfolio list, every site sorted by variance', caption: 'Screenshot' },
          { question: 'What is happening on that one?', answer: 'The site view, with this cycle laid over the planned geometry.', overlay: 'The site view', caption: 'Screenshot' },
          { question: 'Why did that slip?', answer: 'Completion by activity, so the slip has a cause rather than a percentage.', overlay: 'Activity breakdown', caption: 'Screenshot' },
          { question: 'Show me the evidence.', answer: 'The frame the number came from, with its date.', overlay: 'The frame behind the number', caption: 'Real capture' },
        ],
      },
      { blockType: 'cycleStrip',
        heading: 'Every state it can be in.',
        beats: [
          { title: 'The site is flown', body: 'Same path, same altitude, same heading as every previous cycle. Nobody on site changes what they do.' },
          { title: 'Everything is measured', body: 'Completion by activity, volumes, deviations and breaches, each one with a location attached.' },
          { title: 'The pack lands', body: 'Submittable as it stands. You did not assemble it and nobody chased a contractor for a photograph.' },
          { title: 'You get on with it', body: 'Nothing to do until the next cycle, unless something is flagged. Most months, nothing is.' },
        ],
      },
      { blockType: 'stateCards',
        cards: [
          { state: 'Baseline only', dot: 'neutral', overlay: 'First cycle, no comparison yet', provenance: 'placeholder', body: 'First cycle flown. There is a measurement but nothing to compare it against yet.' },
          { state: 'On plan', dot: 'good', overlay: 'On plan, no action', provenance: 'placeholder', body: 'Measured completion matches the programme within tolerance. No action offered, because none is needed.' },
          { state: 'Drifting', dot: 'watch', overlay: 'Behind plan, forecast holds', provenance: 'placeholder', body: 'Measured completion is behind plan but the forecast finish still holds. Flagged, not escalated.' },
          { state: 'Forecast moved', dot: 'alert', overlay: 'Finish date moved, with the reason', provenance: 'placeholder', body: 'The projected finish date has changed. The view shows which measurements moved it rather than just the new date.' },
        ],
      },
      { blockType: 'outputsBento',
        heading: 'What comes out.',
        outputs: [
          { title: 'Progress figures', body: 'Measured completion per activity, floor or chainage, against plan.', formats: 'XLSX, CSV', size: 'large' },
          { title: 'Measured quantities', body: 'Cut, fill and stockpile volumes with the surfaces they came from.', formats: 'XLSX, LandXML', size: 'large' },
          { title: 'Orthomosaic', body: 'The capture itself, georeferenced, at 2 cm per pixel.', formats: 'GeoTIFF', size: 'large' },
          { title: 'Point cloud', body: 'The processed cloud, for your own measurement or modelling.', formats: 'LAS, LAZ', size: 'small' },
          { title: 'Deviation list', body: 'Where built work departs from the model, each with a location.', formats: 'XLSX, CSV', size: 'small' },
          { title: 'The pack', body: 'The submittable monthly document, assembled from the above.', formats: 'PDF', size: 'small' },
          { title: 'API access', body: 'The same figures, into your own dashboard or ERP.', formats: 'REST, JSON', size: 'small' },
        ],
      },
      { blockType: 'twoColumnLists',
        heading: 'What you control, and what it connects to.',
        left: { title: 'Settings that are yours', items: [
          { title: 'Capture schedule', body: 'How often the site is flown, and on which days of the month.' },
          { title: 'Activity breakdown', body: 'Which activities are tracked and how they roll up to a site figure.' },
          { title: 'Tolerance', body: 'How far from plan counts as drifting before anything is flagged.' },
          { title: 'Who is alerted', body: 'Which people see which flags, and through which channel.' },
          { title: 'Baseline programme', body: 'Which version of the schedule progress is measured against.' },
        ]},
        right: { title: 'Where Progress sits', items: [
          { title: 'Build Safe', body: 'Reads the same captures for breaches rather than for completion.', href: '/build/progress' },
          { title: 'Build Quality', body: 'Deviation against model, from the same flight.', href: '/build/progress' },
          { title: 'Build Assets', body: 'Asset register and condition, on the same site record.', href: '/build/progress' },
          { title: 'Build Mapping', body: 'The underlying survey outputs the rest sit on.', href: '/build/progress' },
          { title: 'Birdscale Build', body: 'All five capabilities on one record.', href: '/build' },
        ]},
      },
      faqBlock, ctaBlock,
    ],
  })

  payload.logger.info('build pages done')
  process.exit(0)
}

try { await run() } catch (e) { console.error('SEED PAGES FAILED:', e); process.exit(1) }
