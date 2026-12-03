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
  blockType: 'crossSell',
  heading: 'Your site data works across Birdscale.',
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

  /* ───────── EARTH OVERVIEW ───────── */
  await upsert(payload, 'earth', {
    title: 'Birdscale Earth', slug: 'earth',
    metaTitle: 'Birdscale Earth · Restoration you can prove',
    metaDescription: 'Seven modules measure lakes, land, forests, waste and flood risk, acre by acre against a dated baseline.',
    layout: [
      { blockType: 'splitHero',
        eyebrow: 'Birdscale Earth · Restore · Forest · Waste · Flood · Land · Watch · dMRV',
        heading: 'Restoration you can prove, acre by acre.',
        body: 'Seven modules measure lakes, land, forests, waste and flood risk. Earth AI tells you what to do next, and funders, auditors and government partners read the same record you do.',
        ctas: [{ label: 'Request a demo', href: '/contact', style: 'primary' }, { label: 'See a sample report', href: '/resources', style: 'secondary' }],
        media: { overlay: 'app.birdscale.* / earth', provenance: 'placeholder' },
        stats: [
          { title: 'Area cleared 28.97 ac', meta: 'of 383.13 under restoration' },
          { title: 'Lake bank 36.77%', meta: 'progress against baseline' },
          { title: 'Periyanayagi Amman Lake', meta: '383.13 ac' },
        ],
      },
      { blockType: 'figureGrid',
        heading: 'A capture does not produce a report.',
        intro: 'It produces a record, and the record is what a funder will accept.',
        figures: [
          { title: 'The lake from the air', body: 'The whole tank in one frame, flown the same way each cycle.', caption: 'Real capture · cleared for use', provenance: 'placeholder', size: 'large' },
          { title: 'The shoreline', body: 'Where water meets bund and crop.', caption: 'Real capture', provenance: 'placeholder', size: 'small' },
          { title: 'A ground reading', body: 'The field team verifying an acre.', caption: 'Real capture', provenance: 'placeholder', size: 'small' },
          { title: 'The cleared block', body: 'Invasive growth gone, waterline visible behind.', caption: 'Real capture', provenance: 'placeholder', size: 'wide' },
        ],
      },
      { blockType: 'processArticles',
        heading: 'How the record is made.',
        articles: [
          { title: 'We fly the baseline', lead: 'Before anything is cleared, desilted or planted.',
            points: ['The full site, at a fixed heading','Water extent, canopy and bare ground','Dated and held, unedited'].map(pt),
            primary: { overlay: 'The tank before any work started', caption: 'Real capture', provenance: 'placeholder' },
            secondary: { overlay: 'Invasive growth at head height', caption: 'Real capture', provenance: 'placeholder' } },
          { title: 'The models read the land', lead: 'Water, canopy, waste, encroachment and flood lines.',
            points: ['Seven modules, run singly or together','Trained on Indian land and water','Compared against the dated baseline'].map(pt),
            primary: { overlay: 'Classified layers over the site', caption: 'Schematic', provenance: 'schematic' },
            secondary: { overlay: 'The model reading a shoreline', caption: 'Schematic', provenance: 'schematic' } },
          { title: 'Change is measured acre by acre', lead: 'Against the baseline, not against last year’s photograph.',
            points: ['Water extent, canopy cover, cleared area','Regrowth and encroachment between cycles','Acre-by-acre change, verified each cycle'].map(pt),
            primary: { overlay: 'Acre-by-acre change against baseline', caption: 'Real output', provenance: 'placeholder' },
            secondary: { overlay: 'The shoreline that produced it', caption: 'Real capture', provenance: 'placeholder' } },
        ],
      },
      { blockType: 'moduleGrid',
        heading: 'Seven modules, one record.',
        intro: 'Start with one. They share the same baseline, so adding another does not mean starting again.',
        modules: [
          { name: 'Earth Restore', body: 'Lakes and degraded land, measured acre by acre against a dated baseline.', href: '/earth/restore', status: 'live' },
          { name: 'Earth Forest', body: 'Canopy and survival on planted blocks.', href: '/earth/restore', status: 'live' },
          { name: 'Earth Waste', body: 'Landfill and dump volumes, measured rather than estimated.', href: '/earth/restore', status: 'live' },
          { name: 'Earth Flood', body: 'Flood lines and exposure across a catchment.', href: '/earth/restore', status: 'live' },
          { name: 'Earth Land', body: 'Degraded land outside a water body.', href: '/earth/restore', status: 'live' },
          { name: 'Earth Watch', body: 'Alerts between scheduled cycles.', href: '/earth/restore', status: 'live' },
          { name: 'Earth dMRV', body: 'The same record, formatted as registry evidence.', href: '/carbon', status: 'live' },
        ],
      },
      crossSell, faqBlock, ctaBlock,
    ],
  })

  /* ───────── EARTH INTERNAL ───────── */
  await upsert(payload, 'earth/restore', {
    title: 'Earth Restore', slug: 'earth/restore',
    metaTitle: 'Earth Restore · Birdscale Earth',
    metaDescription: 'Restore lakes and degraded land, and prove it acre by acre.',
    layout: [
      { blockType: 'annotatedVisual',
        heading: 'Restore lakes and degraded land, and prove it acre by acre.',
        ctas: [{ label: 'Measure my baseline', href: '/contact', style: 'primary' }, { label: 'About Birdscale Earth', href: '/earth', style: 'secondary' }],
        viewLabel: 'THE CYCLE VIEW', viewCaption: 'What you land on when you open a site',
        provenance: 'placeholder',
        pins: [
          { x: 16, y: 22, note: 'Cycle selector, every cycle back to the baseline.' },
          { x: 66, y: 18, note: 'Acre counter, this cycle and cumulative.' },
          { x: 24, y: 64, note: 'Site view, with classified layers over the capture.' },
          { x: 72, y: 56, note: 'Layer toggles: water, canopy, cleared ground, encroachment.' },
          { x: 46, y: 82, note: 'Baseline, held unedited, that everything is measured against.' },
        ],
        legend: [
          { title: 'Cycle selector', body: 'Every cycle back to the baseline.' },
          { title: 'Acre counter', body: 'Area changed this cycle, and cumulatively.' },
          { title: 'Site view', body: 'The capture, with classified layers over it.' },
          { title: 'Layer toggles', body: 'Water, canopy, cleared ground, encroachment.' },
          { title: 'Baseline', body: 'This cycle against the dated baseline.' },
        ],
      },
      { blockType: 'stepperList',
        heading: 'What you see, in the order you meet it.',
        lead: 'Earth Restore opens on the baseline, not on today. That is deliberate. The first thing an operator or a funder needs to establish is what the site looked like before anything happened, because every number after it is meaningless without that frame.',
        steps: [
          { question: 'What was here before?', answer: 'The dated baseline, held unedited. Every number on this page is measured against it.', overlay: 'The baseline, dated and held', caption: 'Real capture' },
          { question: 'What does it look like now?', answer: 'This cycle, flown on the same heading as the baseline.', overlay: 'This cycle', caption: 'Real capture' },
          { question: 'What actually changed?', answer: 'Water extent, canopy, cleared area and encroachment, each measured per acre.', overlay: 'Classified change', caption: 'Schematic' },
          { question: 'Has it held?', answer: 'Regrowth and encroachment between cycles, surfaced in the gap rather than at year end.', overlay: 'Regrowth flagged', caption: 'Real capture' },
        ],
      },
      { blockType: 'cycleStrip',
        heading: 'Every state a site can be in.',
        beats: [
          { title: 'The site is captured', body: 'The same heading as the baseline, so the comparison is a measurement rather than an impression.' },
          { title: 'Classified and counted', body: 'Water, canopy, cleared ground and encroachment, each measured per acre against the dated baseline.' },
          { title: 'The pack is built', body: 'Baseline, this cycle and the difference, with the capture behind every figure one click away.' },
          { title: 'Watch runs', body: 'Regrowth and encroachment surface in the gap rather than at the end of a funding year.' },
        ],
      },
      { blockType: 'stateCards',
        cards: [
          { state: 'Baseline only', dot: 'neutral', overlay: 'Baseline in, nothing claimed', provenance: 'placeholder', body: 'The first capture is in and nothing is being claimed yet. The view shows a measurement with no comparison rather than a change of zero.' },
          { state: 'Progressing', dot: 'good', overlay: 'Change against baseline', provenance: 'placeholder', body: 'Measured change is in the direction the project intends, cycle on cycle, against the dated baseline.' },
          { state: 'Holding', dot: 'watch', overlay: 'No change this cycle', provenance: 'placeholder', body: 'No measurable change this cycle. Reported as holding rather than quietly omitted, because a flat cycle is information.' },
          { state: 'Reversing', dot: 'alert', overlay: 'Regrowth flagged', provenance: 'placeholder', body: 'Regrowth or encroachment has undone measured progress. Flagged in the cycle it happens, not at the year end.' },
        ],
      },
      { blockType: 'outputsBento',
        heading: 'What comes out.',
        outputs: [
          { title: 'Acre-by-acre change', body: 'Water extent, canopy cover and cleared area per cycle, against the dated baseline.', formats: 'XLSX, CSV', size: 'large' },
          { title: 'Classified layers', body: 'Water, canopy, cleared ground and encroachment as mapped polygons.', formats: 'GeoJSON, SHP', size: 'large' },
          { title: 'Orthomosaic', body: 'The capture itself, georeferenced, at 2 cm per pixel.', formats: 'GeoTIFF', size: 'large' },
          { title: 'Baseline record', body: 'The first capture, dated and held unedited for the life of the project.', formats: 'GeoTIFF, PDF', size: 'small' },
          { title: 'Regrowth alerts', body: 'What came back between cycles, with the frame that shows it.', formats: 'CSV, PDF', size: 'small' },
          { title: 'dMRV evidence pack', body: 'The same record, formatted for a registry or a funder.', formats: 'PDF', size: 'small' },
          { title: 'API access', body: 'The same figures, into your own dashboard or reporting.', formats: 'REST, JSON', size: 'small' },
        ],
      },
      { blockType: 'twoColumnLists',
        heading: 'What you control, and what it connects to.',
        left: { title: 'Settings that are yours', items: [
          { title: 'Cycle frequency', body: 'How often the site is captured. Monthly, quarterly or seasonal.' },
          { title: 'Project boundary', body: 'The line everything is measured inside, and any sub-blocks within it.' },
          { title: 'Modules', body: 'Which of the seven run on this site. Start with one, add later.' },
          { title: 'Alert thresholds', body: 'How much regrowth or encroachment triggers a flag between cycles.' },
          { title: 'Who receives the pack', body: 'Funder, auditor, partner. Each sees the same record.' },
        ]},
        right: { title: 'Where Restore sits', items: [
          { title: 'Earth dMRV', body: 'The same record, formatted as registry evidence.', href: '/carbon' },
          { title: 'Earth Watch', body: 'Alerts between scheduled cycles.', href: '/earth' },
          { title: 'Earth Forest', body: 'Canopy and survival on planted blocks.', href: '/earth' },
          { title: 'Earth Land', body: 'Degraded land outside a water body.', href: '/earth' },
          { title: 'Birdscale Earth', body: 'All seven modules on one record.', href: '/earth' },
        ]},
      },
      faqBlock, ctaBlock,
    ],
  })

  payload.logger.info('earth pages done')
  process.exit(0)
}
try { await run() } catch (e) { console.error('FAILED:', e); process.exit(1) }
