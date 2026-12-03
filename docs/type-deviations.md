# Where the design system departs from the Figma file

The system sets two families and a 16px floor. The Figma file uses three
families and sizes down to 11px. Every divergence is listed here so it is a
recorded decision rather than a discovery at review.

## 1. Geist Mono removed

The file uses Geist Mono for eyebrows, column keys, format chips, figure
captions and the fake URL bars. All of these now use Urbanist, uppercase,
tracked out at 0.08em, via the `.label` role.

Affected: hero eyebrow, section eyebrows, stat labels, legend keys, bento
format chips (GeoTIFF, LAS/LAZ, PDF), the `app.birdscale.*` breadcrumb,
figure captions, contact rail keys, footer column heads.

The trade: mono gave the format chips a technical feel that suited a product
built on measurement. Urbanist tracked out reads cleaner but less instrumented.
Worth a look on the Build and Services pages specifically.

## 2. Sizes raised to the 16px floor

| Element | Figma | Now | Effect |
|---|---|---|---|
| Header nav | 14px | 16px | Nav is wider. Collapses at 1200 rather than 1080. |
| Announcement bar | 13.5px | 16px | Bar is taller. Long text may wrap below ~900px. |
| Header actions | 14px | 16px | Buttons raised 34px to 40px to carry the text. |
| Body copy in cards | 13.5px | 16px | Cards are taller. Grids run longer. |
| Figure captions | 12.5px | 16px | Captions now compete with body copy for attention. |
| Legend strip cells | 12.5px | 16px | Five-across strips are tight at 1280. |
| Format chips | 11px | 16px | Chips are noticeably larger. |
| Stat labels | 12.5px | 16px | Stat rows are taller. |
| Footer links | 13.5px | 16px | Footer is taller. |

Every page is longer as a result. The homepage grew by roughly a fifth.

## 3. Buttons

Height raised from 40px to 48px so 16px text sits correctly. Header actions
keep a 40px variant. Square corners and the white-on-#1a1a1a primary are from
the file and unchanged.

## 4. Heading scale

The file only anchors h1 at 56px. h2 at 40px is also from the file. h3 at 32px
and h4 at 24px are mine, on a scale that lands cleanly between 40 and the 20px
lead. If the file specifies different values for a given section, the file wins
on that section and this scale is the default elsewhere.

## 5. Still open

- Whether the five-across legend strip should drop to three-across at 1280 now
  that cells carry 16px text.
- Whether format chips should keep a tabular feel some other way, for instance
  a border and tighter tracking, now that mono is gone.
