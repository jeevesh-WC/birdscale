# Birdscale

The Birdscale website: Next.js and Payload CMS in one app, running as a
Hostinger Node.js web app with Postgres on Supabase.

**Deploying, publishing and troubleshooting: [DEPLOY.md](./DEPLOY.md).**

---

## Shape of the repo

```
src/
  app/(frontend)/   the site: routes, fonts, design tokens
  app/(payload)/    the admin and the REST and GraphQL APIs
  blocks/           block schemas: what each section type holds
  collections/      pages, posts, authors, topics, faqs, media, enquiries
  globals/          header, footer, site settings
  components/
    blocks/         a React component per block schema
    motion/         one observer driving reveals and counters site-wide
  lib/              Zoho forwarding, HTML to Lexical for seeding
  seed*.ts          the content, as code; seed-all.sh runs them in order
```

## Changing things

**Any page or article**: the admin at `/admin`. Pages are built by stacking
blocks, and nothing there needs a deploy.

**A new block type**: a schema in `src/blocks` and a component in
`src/components/blocks`, registered in `RenderBlocks.tsx`. Those three go
together; a schema with no component renders nothing.

**How a section looks**: the component in `src/components/blocks` and its rules
in `blocks.css`.

**Colour, type or spacing anywhere**: `src/app/(frontend)/tokens.css`. Nothing
should hardcode a colour or a size that belongs there.

## The design system

Urbanist is the primary typeface, Inter the secondary. Body text never goes
below 16px and h1 is 56px. Nothing is rounded: every surface in the design is
square, and the one exception is the message bubble in the site selector.

`/style-guide` renders the whole system on one page: the type scale, the
palette, buttons, spacing and the grid. It is noindexed.

`docs/type-deviations.md` records every place the 16px floor pushed a value
above what Figma specifies, and why.

## Seeding

`npm run seed` rebuilds every page from `src/seed*.ts`, overwriting by slug. It
is how the site was first filled and how a fresh local database gets content.

It refuses to run against anything but a local database unless you force it,
because against production it would throw away whatever has been edited in the
admin.

## Content rules this repo enforces

The site claims **real outputs, not renders**, so:

- evidence images, client projects and product screens are real captures, never
  AI-generated, and `npm run check` fails if a placeholder ships
- client names appear as text, not logos, until written permission exists
- no statistic is invented. Where the design carries `[X]`, that is Birdscale's
  number to supply and it stays visible as a placeholder rather than being
  guessed
- an FAQ with no answer is not rendered, so the question stays on file as a
  record of what is still owed
- pricing shows the shape of a quote, not figures, until rates are approved

## Still outstanding

Tracked in full in the project notes, but the short version:

- around 34 real captures, and an anonymised real report to replace the
  illustrative dashboard figures
- approved pricing rates, and around 25 FAQ answers
- the sales phone number and the two street addresses
- the Zoho web form IDs, without which enquiries are saved but not forwarded
- real named blog authors
- legal copy for the six pages under `/legal`, which currently say plainly that
  they are being prepared
- confirmed registry status per carbon path
