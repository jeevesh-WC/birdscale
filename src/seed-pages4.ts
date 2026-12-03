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
const L = (label: string) => ({ label })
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

  /* ───────── CARBON OVERVIEW ───────── */
  await upsert(payload, 'carbon', {
    title: 'Carbon projects', slug: 'carbon',
    metaTitle: 'Carbon projects · Measured from day one',
    metaDescription: 'Restoration, biochar and regenerative agriculture, verified by dMRV from the baseline on.',
    layout: [
      { blockType: 'splitHero',
        eyebrow: 'Carbon projects',
        heading: 'Carbon credits, measured from day one.',
        body: 'Run with Invasive AI and cyber-physical removal machines, and verified by dMRV from the baseline on rather than estimated at the end.',
        ctas: [{ label: 'Talk to us', href: '/contact', style: 'primary' }, { label: 'See how dMRV works', href: '/earth/restore', style: 'secondary' }],
        media: { overlay: 'app.birdscale.* / carbon', provenance: 'placeholder' },
      },
      { blockType: 'tabbedPaths',
        heading: 'One practice, four ways in.',
        intro: 'The same measured record, read by whoever needs it.',
        paths: [
          { label: 'Restoration', title: 'Restoration', registryStatus: 'tbc',
            body: 'Invasive removal and native planting, measured acre by acre against a dated baseline.',
            points: ['Baseline captured before any work','Removal mapped per cycle','Evidence pack ready for the registry'].map(pt),
            ctas: [{ label: 'Talk to us', href: '/contact', style: 'primary' }] },
          { label: 'Biochar', title: 'Biochar', registryStatus: 'tbc',
            body: 'Feedstock, production and application tracked so the removal can be evidenced rather than asserted.',
            points: ['Feedstock measured at source','Application mapped to plots','Chain of custody held on the record'].map(pt) },
          { label: 'Regenerative agriculture and rice', title: 'Regenerative agriculture and rice', registryStatus: 'tbc',
            body: 'Practice change measured per plot, across a season rather than at the end of one.',
            points: ['Per-plot baseline','Season by season comparison','Field data tied to the capture'].map(pt) },
          { label: 'For landowners, investors, buyers', title: 'A path for everyone in the project', registryStatus: 'tbc',
            body: 'The same record, read three ways, so nobody is relying on somebody else’s summary.',
            points: ['Landowners see their own plot','Investors see the portfolio','Buyers see the evidence pack'].map(pt) },
        ],
      },
      { blockType: 'moduleGrid',
        heading: 'Where each path actually stands.',
        intro: 'Including the ones that are not ready. A registry status we cannot confirm is shown as unconfirmed rather than implied.',
        modules: [
          { name: 'Restoration', body: 'Running on live sites. Registry pathway to be confirmed by Birdscale.', status: 'tbc' },
          { name: 'Biochar', body: 'In development. Measurement approach defined, registry route not yet confirmed.', status: 'dev' },
          { name: 'Regenerative agriculture', body: 'In development, with per-plot baselines being captured.', status: 'dev' },
          { name: 'Rice', body: 'In development. Methodology under review.', status: 'dev' },
        ],
      },
      { blockType: 'statementBand',
        heading: 'Measured from day one, not estimated at the end.',
        tone: 'mint',
        points: [
          { title: 'The baseline comes first', body: 'Nothing is claimed until the site has been captured and dated. A project that starts measuring after the work has begun has nothing to measure against.' },
          { title: 'Every cycle, the same way', body: 'The same heading, the same classification, the same method, so a change is a measurement rather than a difference between two photographs.' },
          { title: 'The evidence travels', body: 'Funder, auditor, registry and landowner open the same record, with the capture behind every figure.' },
        ],
      },
      crossSell, faqBlock, ctaBlock,
    ],
  })

  /* ───────── SERVICES OVERVIEW ───────── */
  await upsert(payload, 'services', {
    title: 'Expert services', slug: 'services',
    metaTitle: 'Expert services · Data and expertise when you need them',
    metaDescription: 'Surveys and remote sensing, drone operations, assets and BIM, environment and climate.',
    layout: [
      { blockType: 'splitHero',
        eyebrow: 'Expert services',
        heading: 'Data and expertise, when you need them.',
        body: 'Our own certified teams capture the data, under DGCA rules where flying is involved, and it can feed straight into the Birdscale platform if you want it to.',
        ctas: [{ label: 'Request a quote', href: '/contact', style: 'primary' }, { label: 'How it works', href: '/services/surveys', style: 'secondary' }],
        media: { overlay: 'Surveys and remote sensing in the field', provenance: 'placeholder' },
      },
      { blockType: 'moduleGrid',
        heading: 'Four groups, one desk.',
        modules: [
          { name: 'Surveys and remote sensing', body: 'Drone, satellite, LiDAR, bathymetric, GPR, thermal.', href: '/services/surveys', status: 'live' },
          { name: 'Drone operations', body: 'Pilots, drone-in-a-box, DGCA permissions, training.', href: '/services/surveys', status: 'live' },
          { name: 'Assets and BIM', body: 'Scan-to-BIM, as-builts, digital twins, GIS.', href: '/services/surveys', status: 'live' },
          { name: 'Environment and climate', body: 'EIA, monitoring, biodiversity, dMRV, ESG.', href: '/services/surveys', status: 'live' },
        ],
      },
      { blockType: 'twoPanels',
        heading: 'Two ways to work with us. One job, or every month.',
        left: { title: 'One job', items: [
          { title: 'A single capture', body: 'One site, one flight, the outputs handed over.', href: '/contact' },
          { title: 'A one-off survey', body: 'Boundary, volumes or a scan, delivered and done.', href: '/contact' },
        ], ctas: [{ label: 'Request a quote', href: '/contact', style: 'primary' }] },
        right: { title: 'Every month', items: [
          { title: 'A standing cycle', body: 'The same site, captured on a schedule, feeding the platform.', href: '/build' },
          { title: 'Capture plus platform', body: 'Our team flies it, Build or Earth reads it.', href: '/pricing' },
        ], ctas: [{ label: 'See pricing', href: '/pricing', style: 'secondary' }] },
        footnote: { title: 'How they connect', body: 'Services are optional. Run Build or Earth on your own data or another vendor’s capture, or let our team fly, scan and survey for you.', linkLabel: 'How it works', linkHref: '/services/surveys' },
      },
      crossSell, faqBlock, ctaBlock,
    ],
  })

  /* ───────── SERVICE INTERNAL ───────── */
  await upsert(payload, 'services/surveys', {
    title: 'Surveys and remote sensing', slug: 'services/surveys',
    metaTitle: 'Surveys and remote sensing · Birdscale',
    metaDescription: 'Delivered by our own certified teams under DGCA rules, feeding Build, Earth and Landlord.',
    layout: [
      { blockType: 'annotatedVisual',
        heading: 'Surveys and remote sensing. Feeds Build, Earth and Landlord.',
        ctas: [{ label: 'Request a quote', href: '/contact', style: 'primary' }],
        viewLabel: 'IN THE FIELD', viewCaption: 'Every job on this page is delivered by our own certified teams',
        provenance: 'placeholder',
        legend: [
          { title: 'Aerial progress', body: 'The whole site at 2 cm per pixel.' },
          { title: 'Interior walkthrough', body: 'Everything a drone cannot see.' },
          { title: 'Continuous camera', body: 'The hours between captures.' },
          { title: 'Wide area', body: 'When the site is bigger than a flight.' },
        ],
      },
      { blockType: 'statsRow',
        stats: [
          { value: '2 cm', label: 'Per pixel, ground sample distance', approved: true },
          { value: '±5 cm', label: 'Volume accuracy, measured', approved: true },
          { value: 'Day 5', label: 'Capture to delivered pack', approved: true },
          { value: '24', label: 'Detection classes on a site', approved: true },
        ],
      },
      { blockType: 'figureGrid',
        heading: 'What the capture actually gives you.',
        intro: 'Every item below comes out of the same flight. You are not commissioning six surveys, you are commissioning one and reading it six ways.',
        figures: [
          { title: 'Progress against plan', body: 'Measured by activity, floor or chainage and compared against the programme, not against the claim.', caption: 'Real output', provenance: 'placeholder', size: 'large' },
          { title: 'Volumes and earthwork', body: 'Cut and fill from the capture itself, so a billing claim can be checked without a resurvey.', caption: 'Real output', provenance: 'placeholder', size: 'small' },
          { title: 'Located findings', body: 'Every deviation, breach and defect pinned to a place you can walk to, with the frame attached.', caption: 'Real output', provenance: 'placeholder', size: 'small' },
        ],
      },
      { blockType: 'comparisonTable',
        heading: 'From a site visit to a site that reports itself.',
        leftTitle: 'How it is done now', rightTitle: 'How it is done here',
        rows: [
          { leftTitle: 'A site visit', left: 'Someone drives out, walks the works and writes it up from memory and a phone camera.', rightTitle: 'A capture on a schedule', right: 'The site records itself on a fixed path, whether or not anyone was free that week.' },
          { leftTitle: 'A percentage somebody reported', left: 'Progress is whatever the contractor claims it is, and nobody has the means to check it.', rightTitle: 'A measured number', right: 'Progress against the programme, by activity and by location, on the same basis every cycle.' },
          { leftTitle: 'A resurvey to settle a bill', left: 'Quantities are disputed, so a second survey is commissioned to argue with the first.', rightTitle: 'A quantity both sides read', right: 'Volumes from the capture, to about ±5 cm, the same figure for the contractor and the consultant.' },
          { leftTitle: 'A folder of photographs', left: 'Thousands of frames nobody can search, tied to no plan and no date you can trust.', rightTitle: 'A searchable record', right: 'Every frame located, dated and tied to the plan, so a question takes a minute rather than a week.' },
        ],
      },
      { blockType: 'outputsBento',
        heading: 'Where this gets used.',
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
      faqBlock, ctaBlock,
    ],
  })

  payload.logger.info('carbon + services done')
  process.exit(0)
}
try { await run() } catch (e) { console.error('FAILED:', e); process.exit(1) }
