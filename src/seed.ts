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


const run = async () => {
  const payload = await getPayload({ config })

  // ---- admin user ----
  const existing = await payload.find({ collection: 'users', limit: 1 })
  if (existing.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email: 'rohit@baddesign.io', password: 'birdscale-dev', name: 'Rohit Kadam', role: 'admin' },
    })
    payload.logger.info('admin user created')
  }

  // ---- globals ----
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Birdscale',
      defaultMetaDescription:
        'Geospatial intelligence for construction, land and water. Measured from real capture, not estimated.',
      announcement: {
        show: true,
        text: 'The Periyanayagi Amman Lake dashboard is live: restoration tracked acre by acre.',
        linkLabel: 'See it',
        href: '/earth/periyanayagi-amman-lake',
      },
    },
  })

  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'Products', children: [
          { label: 'Birdscale Build', description: 'Construction monitoring', href: '/build' },
          { label: 'Birdscale Earth', description: 'Land, water and forest', href: '/earth' },
          { label: 'Birdscale Landlord', description: 'Survey, geofence and alerts', href: '/landlord' },
        ]},
        { label: 'Industries', href: '/industries' },
        { label: 'Carbon projects', href: '/carbon' },
        { label: 'Expert services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Resources', href: '/resources' },
      ],
      actions: [
        { label: 'For landowners', href: '/landlord', style: 'quiet' },
        { label: 'Login', href: 'https://app.birdscale.com', style: 'outlined' },
        { label: 'Request a demo', href: '/contact', style: 'filled' },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      blurb: 'Know the true state of every site, and what to do next.',
      columns: [
        { title: 'Products', links: [
          { label: 'Birdscale Build', href: '/build' },
          { label: 'Build 360 · Build Safe · Build AI', href: '/build/progress' },
          { label: 'Birdscale Earth (seven modules)', href: '/earth' },
          { label: 'Birdscale Landlord', href: '/landlord' },
          { label: 'Carbon projects', href: '/carbon' },
          { label: 'Expert services', href: '/services' },
        ]},
        { title: 'Company', links: [
          { label: 'About us', href: '/about' },
          { label: 'Careers', href: '/careers' },
          { label: 'News', href: '/resources/blog' },
          { label: 'Media coverage', href: '/resources/media' },
          { label: 'Social impact', href: '/social-impact' },
          { label: 'Contact us', href: '/contact' },
          { label: 'Partners', href: '/partners' },
          { label: 'Become a pilot', href: '/careers/pilots' },
        ]},
        { title: 'Trust', links: [
          { label: 'Security', href: '/legal/security' },
          { label: 'Data ownership and use', href: '/legal/data' },
          { label: 'DGCA compliance', href: '/legal/dgca' },
          /* Figma greys the parenthetical; it stays unlinked until a
             certification is actually held and can be named. */
          { label: 'Certifications (only those held)' },
        ]},
        /* The Figma column opens with 'Sales: [one number]'. The number has not
           been supplied, so the line is left out rather than shipped as a
           placeholder; add it here when Birdscale confirm it. */
        { title: 'Contact', links: [
          { label: 'sales@birdscale.com', href: 'mailto:sales@birdscale.com' },
          { label: 'earth@birdscale.com', href: 'mailto:earth@birdscale.com' },
          { label: 'WhatsApp', href: '/contact' },
          { label: 'Coimbatore · Chennai' },
        ]},
      ],
      legalLine: '© ' + new Date().getFullYear() + ' Birdscale',
      policyLinks: [
        { label: 'Privacy Policy (DPDP Act 2023)', href: '/legal/privacy' },
        { label: 'Terms of Service', href: '/legal/terms' },
        { label: 'Cookie policy', href: '/legal/cookies' },
      ],
    },
  })

  // ---- FAQs ----
  const faqSeed = [
    { question: 'Can I see the raw capture behind any number?', topic: 'build',
      answer: 'Yes, from anywhere in the product. Every figure in every view links back to the frame it came from, with its date. A number you cannot trace is not evidence.' },
    { question: 'What happens to a cycle we miss?', topic: 'build', answer: '' },
    { question: 'Who owns the data?', topic: 'general', answer: '' },
    { question: 'Do I need my own drones or pilots?', topic: 'general', answer: '' },
    { question: 'How accurate are the volumes?', topic: 'services', answer: '' },
    { question: 'Can I start with one site?', topic: 'general', answer: '' },
  ]
  for (const f of faqSeed) {
    const found = await payload.find({ collection: 'faqs', where: { question: { equals: f.question } }, limit: 1 })
    if (found.totalDocs === 0) await payload.create({ collection: 'faqs', data: f as any })
  }
  const faqs = await payload.find({ collection: 'faqs', limit: 20 })
  const faqIds = faqs.docs.map((d: any) => d.id)

  // ---- homepage ----
  const layout = [
    { blockType: 'hero',
      eyebrow: 'Birdscale Intelligence · From orbit to the ground',
      heading: 'Know the true state of every',
      headingAccent: 'site, and what to do next.',
      body: 'Satellites, drones, 360° cameras and LiDAR, from 700 km up to ground level, turned into decisions by Build AI for construction and Earth AI for land and water.',
      ctas: [
        { label: 'Request a demo', href: '/contact', style: 'primary' },
        { label: 'See a sample report', href: '/resources', style: 'secondary' },
      ],
    },
    { blockType: 'processSteps',
      steps: [
        { kicker: 'Data in', title: 'Every sensor', body: 'Drone, satellite, 360°, LiDAR, thermal, field data or your own.' },
        { kicker: 'ML models', title: 'Models that see', body: 'Detection, change, pattern and trend models.' },
        { kicker: 'Vector data', title: 'Pixels to facts', body: 'Boundaries, objects, areas, volumes, change over time.' },
        { kicker: 'Decisions', title: 'AI that decides', body: 'Build AI for construction, Earth AI for Earth systems.' },
      ],
      trustedBy: {
        show: true, label: 'Trusted by', count: '22 customers',
        customers: ['L&T','Zoho Corporation','Tata Projects','Capgemini','Adani Green Energy','Assystem','TVS','Greater Chennai Corporation','TWAD Board','World Bank'].map((name) => ({ name })),
      },
    },
    { blockType: 'twoPanels',
      heading: 'Use our platform, hire our team, or both.',
      intro: 'Birdscale software turns site data into decisions; Birdscale experts capture that data when you need them.',
      left: {
        title: 'Birdscale Intelligence.',
        titleAccent: 'Three products on one platform.',
        items: [
          { title: 'Birdscale Build', body: 'Construction monitoring · Build 360 · Build Safe · Build AI', href: '/build' },
          { title: 'Birdscale Earth', body: 'Restore · Forest · Waste · Flood · Land · Watch · dMRV', href: '/earth' },
          { title: 'Birdscale Landlord', body: 'Survey, geofence and alerts for landowners, EN | தமிழ்', href: '/landlord' },
          { title: 'Carbon projects', body: 'Restoration, biochar, regenerative agriculture and rice, by dMRV', href: '/carbon' },
        ],
        ctas: [
          { label: 'Request a demo', href: '/contact', style: 'primary' },
          { label: 'See pricing', href: '/pricing', style: 'secondary' },
        ],
      },
      right: {
        title: 'Data and expertise,',
        titleAccent: 'when you need them.',
        items: [
          { title: 'Surveys and remote sensing', body: 'Drone, satellite, LiDAR, bathymetric, GPR, thermal', href: '/services/surveys' },
          { title: 'Drone operations', body: 'Pilots, drone-in-a-box, DGCA permissions, training', href: '/services/drone-operations' },
          { title: 'Assets and BIM', body: 'Scan-to-BIM, as-builts, digital twins, GIS', href: '/services/assets-bim' },
          { title: 'Environment and climate', body: 'EIA, monitoring, biodiversity, dMRV, ESG', href: '/services/environment' },
        ],
        ctas: [
          { label: 'Request a quote', href: '/contact', style: 'primary' },
          { label: 'All Expert services', href: '/services', style: 'secondary' },
        ],
      },
      footnote: {
        title: 'How they connect',
        body: 'Services are optional. Run Build or Earth on your own data or another vendor’s capture, or let our team fly, scan and survey for you.',
        linkLabel: 'How it works', linkHref: '/how-it-works',
      },
    },
    { blockType: 'altitudeScale',
      heading: 'Capture at every altitude.',
      intro: 'One team, six ways to see your site. Every capture lands in the same Birdscale dashboard or app.',
      tiers: [
        { value: '700 km', label: 'Satellite', weight: 0.81 },
        { value: '120 m', label: 'Drone', weight: 2.14 },
        { value: '80 m', label: 'LiDAR · thermal', weight: 1 },
        { value: '1.6 m', label: '360° camera', weight: 1 },
        { value: '0 m', label: 'Field data', weight: 1.08 },
        { value: 'Any', label: 'Your own files', weight: 1.93 },
      ],
    },
    { blockType: 'siteSelector',
      heading: 'Where is your site?',
      intro: 'Pick the kind of project or land you look after, and see what Birdscale does there.',
      options: [
        { label: 'Villa and homes', product: 'Build 360', slug: 'build-360', question: 'I build villas. What do I get?',
          title: 'Villa and homes', summary: 'A monthly record of the site that your client can read without a site visit.',
          rows: [ { term: 'You get', detail: 'Build 360 capture and the monthly pack' }, { term: 'Buyers', detail: 'Builders, developers' }, { term: 'Opens', detail: '/build/progress' } ],
          ctas: [{ label: 'Start a pilot', href: '/contact', style: 'primary' }] },
        { label: 'Highway, metro and apartment towers', product: 'Build Safe', slug: 'build-safe', question: 'I run a highway package. What do I get?',
          title: 'Highway, metro and apartment towers', summary: 'Measured progress your engineer, client and authority will accept.',
          rows: [ { term: 'You get', detail: 'Everything in Build 360, plus safety and quality detection' }, { term: 'Buyers', detail: 'EPCs, developers, concessionaires' }, { term: 'Opens', detail: '/build/progress' } ],
          ctas: [ { label: 'Start a pilot', href: '/contact', style: 'primary' }, { label: 'Download a sample report', href: '/resources', style: 'secondary' } ] },
        { label: 'Data centre and factory', product: 'Build AI', slug: 'build-ai', question: 'I am building a plant. What do I get?',
          title: 'Data centre and factory', summary: 'Deviation against the model, from the same flight that measures progress.',
          rows: [ { term: 'You get', detail: 'Build AI deviation and asset tracking' }, { term: 'Buyers', detail: 'Owners, EPCs' }, { term: 'Opens', detail: '/build/quality' } ],
          ctas: [{ label: 'Start a pilot', href: '/contact', style: 'primary' }] },
        { label: 'City and landfill', product: 'Earth Waste and Earth Flood', slug: 'earth-waste', question: 'I manage city assets. What do I get?',
          title: 'City and landfill', summary: 'Waste volumes and flood exposure measured on a cycle, not estimated at year end.',
          rows: [ { term: 'You get', detail: 'Earth Waste and Earth Flood on one baseline' }, { term: 'Buyers', detail: 'Corporations, boards, utilities' }, { term: 'Opens', detail: '/earth' } ],
          ctas: [{ label: 'Talk to us', href: '/contact', style: 'primary' }] },
        { label: 'Lake and degraded land', product: 'Earth Restore', slug: 'earth-restore', question: 'I am restoring a lake. What do I get?',
          title: 'Lake and degraded land', summary: 'Restoration measured acre by acre against a dated baseline you cannot edit.',
          rows: [ { term: 'You get', detail: 'Earth Restore, with dMRV if the project needs it' }, { term: 'Buyers', detail: 'CSR teams, funders, government' }, { term: 'Opens', detail: '/earth/restore' } ],
          ctas: [{ label: 'Measure my baseline', href: '/contact', style: 'primary' }] },
        { label: 'Farmland', product: 'Carbon projects', slug: 'carbon', question: 'I farm. What do I get?',
          title: 'Farmland', summary: 'A carbon path measured from the baseline on, rather than estimated at the end.',
          rows: [ { term: 'You get', detail: 'Regenerative agriculture and rice, by dMRV' }, { term: 'Buyers', detail: 'Landowners, aggregators' }, { term: 'Opens', detail: '/carbon' } ],
          ctas: [{ label: 'See carbon projects', href: '/carbon', style: 'primary' }] },
      ],
    },
    { blockType: 'productTabs',
      heading: 'Real outputs, not renders.',
      intro: 'Click through a Build Safe monthly report and the live lake dashboard. No form.',
      breadcrumb: 'app.birdscale.* / build / highway-package-3 / october',
      tabs: [
        { label: 'Overview',
          caption: 'Drone orthomosaic',
          meta: 'Highway package 3 · October · 120 m · annotation boxes are live overlays from Build AI',
          provenance: 'placeholder',
          /* Figma 6:574 and 6:576, as percentages of the capture */
          overlays: [
            { label: 'Ch 08–11 km · on plan', tone: 'ok', top: 30.1, left: 10.1, width: 21.9, height: 29.9 },
            { label: 'Ch 14–17 km · 9 days behind', tone: 'alert', top: 30.1, left: 40.5, width: 24, height: 37.8 },
          ],
          stats: [
            { value: '62.4%', label: 'Physical progress' },
            { value: '48,210 m³', label: 'Earthwork this month' },
            { value: '7', label: 'Safety alerts' },
            { value: '+18 days', label: 'Forecast finish' },
          ] },
        { label: 'Progress vs plan' }, { label: 'Quantities' }, { label: 'Safety' }, { label: 'Report pack' },
      ],
      disclaimer: 'Illustrative data for the design. Replace with an anonymised real report before launch.',
    },
    { blockType: 'caseBand',
      eyebrow: 'Invasive removal',
      heading: 'Native planting at Periyanayagi Amman Lake, and tracked acre by acre.',
      views: ['Lake overview','Area cleared','Lake bank','Invasive species','dMRV report'].map((label) => ({ label })),
      before: { caption: 'Periyanayagi Amman Lake · baseline drone capture · same angle as “now”', provenance: 'placeholder' },
      after: { caption: 'Periyanayagi Amman Lake · latest drone capture · same angle as “before”', provenance: 'placeholder' },
      method: ['Drone capture monthly','Earth AI regrowth alerts','dMRV report for funder, auditor, government'].map((step) => ({ step })),
      stats: [
        { value: '383.13', label: 'Acres under restoration' },
        { value: '28.97', label: 'Acres cleared, verified by drone' },
        { value: '7.56%', label: 'Lake progress' },
        { value: '36.77%', label: 'Lake bank progress' },
      ],
      body: 'CSR teams, funders and government partners see the same live record: geotagged, time-stamped and ready for audit.',
      ctas: [
        { label: 'Fund a programme', href: '/contact', style: 'primary' },
        { label: 'See the live dashboard', href: '/earth/periyanayagi-amman-lake', style: 'secondary' },
      ],
    },
    { blockType: 'tabbedPaths',
      heading: 'Carbon credits, measured from day one.',
      intro: 'Run with Invasive AI and cyber-physical removal machines, and verified by dMRV from the baseline on.',
      paths: [
        { label: 'Restoration', registryStatus: 'tbc',
          eyebrow: 'Restoration and invasive removal',
          title: 'Lantana, Prosopis and more, removed and replaced with native cover.',
          body: 'Invasive AI maps every patch; removal machines clear it; drones measure the change.',
          caption: 'Removal machine clearing Prosopis', meta: 'Field photo · eye level · 4:3',
          provenance: 'placeholder',
          ctas: [{ label: 'Learn more', href: '/carbon', style: 'secondary' }] },
        { label: 'Biochar', registryStatus: 'tbc',
          eyebrow: 'Biochar',
          title: 'Removed biomass turned into a carbon store rather than smoke.',
          body: 'Feedstock, production and application tracked so the removal can be evidenced rather than asserted.',
          caption: 'Biochar production from removed invasive biomass', meta: 'Field photo · eye level · 4:3',
          provenance: 'placeholder',
          ctas: [{ label: 'Learn more', href: '/carbon/credits', style: 'secondary' }] },
        { label: 'Regenerative agriculture and rice', registryStatus: 'tbc',
          eyebrow: 'Regenerative agriculture and rice',
          title: 'Practice change measured per plot, across a season rather than at the end of one.',
          body: 'Each plot carries its own baseline, so a season can be compared against the one before it.',
          caption: 'Paddy plots under measurement', meta: 'Drone capture · 120 m · 4:3',
          provenance: 'placeholder',
          ctas: [{ label: 'Learn more', href: '/carbon/credits', style: 'secondary' }] },
        { label: 'For landowners, investors, buyers', registryStatus: 'tbc',
          eyebrow: 'One record, read three ways',
          title: 'The same evidence, so nobody relies on somebody else’s summary.',
          body: 'Landowners see their own plot, investors see the portfolio, buyers see the evidence pack.',
          caption: 'dMRV extract as a funder reads it', meta: 'Screen capture · real report',
          provenance: 'placeholder',
          ctas: [{ label: 'Learn more', href: '/carbon', style: 'secondary' }] },
      ],
      alignmentNote: 'Designed to align with: CSI Global Artisan C-Sink · Puro.earth · India CCTS (status shown per project)',
      ctas: [
        { label: 'Start a project', href: '/contact', style: 'primary' },
        { label: 'About Carbon projects', href: '/carbon', style: 'secondary' },
      ],
    },
    { blockType: 'resultsRow',
      /* Figma 6:692 ships [X] in three of the four figures. They stay as the
         design has them until Birdscale supply real ones; only the lake acreage
         is a measured number. */
      items: [
        { kicker: 'Build Safe · Highway', value: '[X] days', body: 'Delay flagged before the schedule showed it.' },
        { kicker: 'Earth Restore · Lake', value: '28.97 ac', body: 'Cleared and verified at Periyanayagi Amman Lake.' },
        { kicker: 'Carbon projects', value: '[X] t', body: 'Biochar produced from removed invasive biomass.' },
        { kicker: 'Landlord · Landowner story', value: '[X] ac', body: 'Watched from abroad; an encroachment caught early.' },
      ],
    },
    { blockType: 'statementBand',
      heading: 'Measured, not reported.',
      intro: 'Every number on a Birdscale report comes from a sensor, a model and a record you can open, and every price is published.',
      tone: 'mint',
      ctas: [{ label: 'View pricing', href: '/pricing', style: 'primary' }],
      points: [
        { title: 'Every sensor, one platform', body: 'Drone, satellite, 360° and LiDAR on one dashboard or app.' },
        { title: 'Models that see, AI that decides', body: 'ML models turn pixels into boundaries, areas and volumes.' },
        { title: 'Published prices', body: 'Build plans, Earth packages and Landlord prices by acre.' },
        { title: 'Expert services when you need them', body: 'Surveys, drone operations, BIM and environmental work.' },
      ],
    },
    { blockType: 'resourceCards',
      heading: 'Guides and sample reports.',
      intro: 'What we actually hand over, available without a form.',
      cards: [
        { kicker: 'Sample', title: 'Build Safe monthly pack', body: 'The submittable document, as a client receives it.', href: '/resources/build-safe-pack' },
        { kicker: 'Guide', title: 'Protecting land from encroachment', body: 'What a surveyed boundary gives you that a document does not.', href: '/resources/blog/protecting-land-from-encroachment' },
        { kicker: 'Sample', title: 'Lake restoration dMRV extract', body: 'Baseline against cycle, as a funder reads it.', href: '/resources/dmrv-extract' },
      ],
    },
    { blockType: 'faq', heading: 'Questions people actually ask.', questions: faqIds },
    { blockType: 'ctaBand',
      heading: 'Start with one site.',
      body: 'Tell us what you are working on. We reply within one working day.',
      ctas: [
        { label: 'Request a demo', href: '/contact', style: 'sky' },
        /* Figma spells this 'Request a Qoute'; corrected here. */
        { label: 'Request a quote', href: '/contact', style: 'ink' },
        { label: 'WhatsApp us', href: '/contact', style: 'signal' },
      ],
    },
  ]

  const home = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })
  const data = {
    title: 'Home',
    slug: 'home',
    metaTitle: 'Birdscale · Geospatial intelligence',
    metaDescription: 'Know the true state of every site. Measured from real capture, not estimated.',
    layout,
  } as any
  if (home.totalDocs > 0) await payload.update({ collection: 'pages', id: home.docs[0].id, data })
  else await payload.create({ collection: 'pages', data })

  payload.logger.info('seed complete')
  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error('SEED FAILED:', e)
  process.exit(1)
}
