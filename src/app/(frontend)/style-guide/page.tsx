import type { Metadata } from 'next'
import './style-guide.css'

export const metadata: Metadata = { title: 'Design system', robots: { index: false, follow: false } }

const type = [
  ['Display / h1', '--t-display', '56px', '63px', '-1.971px', 'Urbanist Medium', 'Page titles. One per page.'],
  ['Heading 2', '--t-h2', '40px', '46px', '-0.025em', 'Urbanist Medium', 'Section titles.'],
  ['Heading 3', '--t-h3', '32px', '38px', '-0.02em', 'Urbanist Medium', 'Sub-sections, feature titles.'],
  ['Heading 4', '--t-h4', '24px', '31px', '-0.015em', 'Urbanist Medium', 'Card titles, panel heads.'],
  ['Lead', '--t-lead', '20px', '30px', '0', 'Inter Regular', 'Section intros, hero body.'],
  ['Body large', '--t-body-lg', '18px', '29px', '0', 'Inter Regular', 'Long-form article copy.'],
  ['Body', '--t-body', '16px', '26px', '0', 'Inter Regular', 'Everything else. The floor.'],
]

const colours = [
  ['--bg', '#04060c', 'Page'], ['--bg-2', '#070a13', 'Raised panel'],
  ['--bg-3', '#0c111c', 'Input, tile'], ['--bg-4', '#121827', 'Selected'],
  ['--bg-header', '#000', 'Header'],
  ['--fg', '#ffffff', 'Primary text'], ['--fg-2', '#c9cbcf', 'Secondary text'],
  ['--mute', '#797d86', 'Tertiary text'], ['--fg-invert', '#1a1a1a', 'On white'],
  ['--line', '#1b2334', 'Divider'], ['--line-2', '#28334a', 'Stronger border'],
  ['--line-hair', '#232428', 'Header rule'], ['--line-btn', '#4a4c52', 'Outlined button'],
  ['--red', '#e8343a', 'Accent, alerts'], ['--sig', '#3fe0a0', 'Positive signal'],
  ['--warn', '#e8a33a', 'Watch state'], ['--mint', '#e7ece6', 'Light section'],
]

const space = [['--s-1','4'],['--s-2','8'],['--s-3','12'],['--s-4','16'],['--s-5','20'],['--s-6','24'],['--s-8','32'],['--s-10','40'],['--s-12','48'],['--s-16','64'],['--s-18','72'],['--s-22','88']]

export default function StyleGuide() {
  return (
    <div className="sg">
      <div className="wrap">
        <header className="sg-head">
          <p className="eyebrow">Design system</p>
          <h1>Birdscale</h1>
          <p className="lede">
            Two families, seven type steps, a 16px floor. Urbanist carries the brand and
            every piece of interface furniture. Inter carries anything long enough to read.
          </p>
        </header>

        {/* ── type ── */}
        <section className="sg-sec">
          <h2>Type scale</h2>
          <div className="sg-type">
            {type.map(([name, token, size, lh, ls, face, use]) => (
              <div className="sg-row" key={token}>
                <div className="sg-spec">
                  <span className="label">{name}</span>
                  <code>{token}</code>
                  <span className="sg-nums">{size} / {lh} / {ls}</span>
                  <span className="sg-face">{face}</span>
                  <span className="sg-use">{use}</span>
                </div>
                <p className="sg-sample" style={{ fontSize: `var(${token})`, fontFamily: face.startsWith('Urbanist') ? 'var(--font-primary)' : 'var(--font-secondary)', fontWeight: face.includes('Medium') ? 500 : 400 }}>
                  Know the true state of every site
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── roles ── */}
        <section className="sg-sec">
          <h2>Text roles</h2>
          <div className="sg-grid3">
            <div><span className="label">Label</span><p className="sg-note">Uppercase, tracked, primary face. Replaces every former mono use: eyebrows, keys, format chips, column heads.</p></div>
            <div><p className="eyebrow">Eyebrow with marker</p><p className="sg-note">A label with the red triangle. Sits above a heading.</p></div>
            <div><span className="numeral" style={{ fontSize: 'var(--t-h2)' }}>48,210</span><p className="sg-note">Numerals are tabular and lining, so a counting animation does not shift the layout.</p></div>
          </div>
        </section>

        {/* ── colour ── */}
        <section className="sg-sec">
          <h2>Colour</h2>
          <div className="sg-colours">
            {colours.map(([token, hex, use]) => (
              <div className="sg-swatch" key={token}>
                <span className="sg-chip" style={{ background: hex }} />
                <code>{token}</code>
                <span className="sg-hex">{hex}</span>
                <span className="sg-use">{use}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── buttons ── */}
        <section className="sg-sec">
          <h2>Buttons and links</h2>
          <div className="btn-row">
            <a className="btn btn-primary" href="#">Request a demo</a>
            <a className="btn btn-secondary" href="#">See a sample report</a>
          </div>
          <p className="sg-note sg-wide">
            Square corners, 48px tall, 24px inline padding, Urbanist Medium at 16px.
            Primary is white on #1a1a1a, which is the design&apos;s own inversion rather than the
            red fill used elsewhere. Header actions use the 40px variant.
          </p>
        </section>

        {/* ── interactions ── */}
        <section className="sg-sec">
          <h2>Interactions</h2>
          <p className="sg-note sg-wide">
            Hover each of these. The design reads as instrumentation, so the states are
            mechanical: fills wipe in from the left with a hard edge, rules thicken, the
            outlined button inverts. Nothing bounces, floats or glows. Everything under the
            cursor settles in 160ms so it feels attached to the pointer, and every hover has
            a matching keyboard focus state, which you can see by tabbing through this page.
          </p>

          <h3 className="sg-sub">Buttons</h3>
          <div className="btn-row">
            <a className="btn btn-primary" href="#interactions">Primary, wipe</a>
            <a className="btn btn-secondary" href="#interactions">Outlined, inverts</a>
            <a className="btn btn-sky" href="#interactions">Sky</a>
            <a className="btn btn-ink" href="#interactions">Ink</a>
            <a className="btn btn-signal" href="#interactions">Signal</a>
          </div>

          <h3 className="sg-sub">Links</h3>
          <div className="rtx-body sg-wide">
            <p>
              A link in prose carries its underline at rest and{' '}
              <a href="#interactions">turns red on hover</a>. A link in the footer or the nav
              has none until you reach it, and then it{' '}
              <a href="#interactions">draws one from the left</a>.
            </p>
          </div>

          <h3 className="sg-sub">Surfaces</h3>
          <div className="sg-hoverrow">
            <div className="sg-demo-panel">
              <h3>Panel</h3>
              <p className="sg-note">Hairline brightens, the accent at the top thickens.</p>
            </div>
            <div className="sg-demo-tile">
              <span className="sg-demo-v">218 px</span>
              <span className="sg-demo-l">Media tile</span>
            </div>
          </div>

          <p className="sg-note sg-wide">
            Captures drift up by three percent over 620ms, slow enough to read as depth
            rather than as a zoom. Reveals, counters and the header condense are handled by a
            single observer, and all of it stops under <code>prefers-reduced-motion</code>,
            where states still change but arrive instantly.
          </p>
        </section>

        {/* ── spacing ── */}
        <section className="sg-sec">
          <h2>Spacing</h2>
          <div className="sg-space">
            {space.map(([token, px]) => (
              <div key={token}><span className="sg-bar" style={{ width: `${px}px` }} /><code>{token}</code><span className="sg-hex">{px}px</span></div>
            ))}
          </div>
          <p className="sg-note sg-wide">4px base. Sections use <code>--sec-y</code>, which clamps between 56 and 88.</p>
        </section>

        {/* ── grid ── */}
        <section className="sg-sec">
          <h2>Layout</h2>
          <div className="sg-grid-demo">
            {Array.from({ length: 12 }).map((_, i) => <span key={i} />)}
          </div>
          <p className="sg-note sg-wide">
            1280 content frame, 40px gutters, 12 columns, 24px gap. The header runs to 1440.
            Gutters drop to 20px below 700. Breakpoints: 1200 nav collapses, 1000 panels stack,
            860 grids go single column.
          </p>
        </section>
      </div>
    </div>
  )
}
