# London Climate Tracker

A one-page site for **families with children visiting London**. It answers one question fast: is today an outdoor day or an indoor day? Then it shows the heat, air, rain and view readings behind that call, the next few days, and checked family actions from official sources.

## Overview

Parents read this on a phone, often outside, in a hurry, with children to manage. The look is **eerie and dystopian**: London at night under smog, seen from a slightly wrong angle. The rule that keeps it usable: **the frame bends, the content doesn't.** Readings, the verdict, advice and sources always sit flat and stay easy to read.

1. **The verdict comes first and is big.** "Outdoor day", "Outdoor, with a backup" or "Indoor day" is the largest text in a block, in tall capitals with a faint glow.
2. **Levels still look like warnings.** Teal, sulphur yellow, smog orange and glowing red follow the Met Office idea of warning colours, pushed toward the eerie but kept clearly different from each other. Every level also has a word next to it ("Hot", "Hazy", "Indoor day"), so colour is never the only signal.
3. **The unease lives in the frame.** A near-black page, ghosts with burning eyes drifting behind the cards and one that sweeps across the top, fog and film grain over everything, a heading that recedes into the distance over a vanishing-point grid, a skewed top bar, and tilted slabs behind each card.

### What we borrowed, and from where

- **Dystopian film and poster design (the mood):** night-time smog, sodium-and-acid colours, tall condensed capitals like an old public-warning poster, instrument-style monospace labels, film grain.
- **Met Office (metoffice.gov.uk):** warning levels explained with colours, and a plain line saying what each level means.
- **Visit London (visitlondon.com):** things to do presented as cards a visitor can scan: a category label, a bold title, a short summary, then the specifics.
- **BBC Weather (structure only):** the forecast strip, a row of days with icon, temperatures and rain chance. No BBC name, logo or branding anywhere.

## Colours (named by their job)

| Token | Value | Job |
|---|---|---|
| `paper` | #0B0E0C | Page background: near-black with a green cast. Also the text colour on every chip |
| `surface` | #141A16 | Card backgrounds, one step up from paper |
| `void` | #000000 | The top bar and the tilted slabs behind cards |
| `ink` | #D9E2CF | All headings, body text and readings: a pale, sickly grey-green |
| `muted` | #97A392 | Secondary text: times, sources, "last checked", notes |
| `primary` | #A7B39F | Structure: the rule under section headings, top borders on check cards |
| `accent` | #B8F03A | Toxic acid green: links, the date line, the active-page marker, "For today" labels, the fog and grid tint |
| `line` | #2B352E | Borders and dividers (never text) |
| `haunt` | #FF2A3D | The ghosts' burning eyes only. Decoration, never text, never a level |

**Level colours** (status only, never decoration):

| Token | Value | Tint (panel background) |
|---|---|---|
| `level-good` | #4FBFA6 pale teal | #0D2420 |
| `level-moderate` | #E2C43B sulphur yellow | #221E0A |
| `level-high` | #EE7A2C smog orange | #2A170A |
| `level-extreme` | #FF4655 glowing red | #2D0C11 |
| `level-unknown` | #8B958D grey | #171C19 |

### Usage notes

- **paper:** the ground for everything. Keep large areas dark; it's what makes the coloured levels glow.
- **ink:** use for every word a visitor needs in order to decide their day.
- **muted:** only for supporting detail (reading times, sources, "last checked", "this is the site's own level"). If removing it would change a family's plan, it should be ink.
- **void:** only behind things: the top bar and the warped slabs. Never put text straight on a slab.
- **primary:** structure only: section rules and check-card borders.
- **accent:** the single highlight colour, for links and "for today" markers, and the faint tint in the fog and grid. It never means good or bad; that's the job of the level colours.
- **line:** hairlines and gaps between tiles. It fails as text, so never use it for words.
- **surface:** behind action cards, check cards, flagged entries and the "unavailable" panel.
- **Level colours:** a full-strength level colour fills the bar on top of a panel or tile and the small chip; its `-tint` fills the panel behind the text. Every chip takes `paper` (dark) text. Grey (`level-unknown`) always comes with the word "Unavailable".

### Contrast (WCAG AA)

Every text colour passes AA (4.5:1) on every background it's used on:

| Text on background | Ratio |
|---|---|
| ink on paper / surface / void | 14.5 / 13.2 / 15.7 |
| ink on any level tint | 12.2 to 13.4 |
| muted on paper / surface | 7.4 / 6.7 |
| muted on any level tint | 6.2 to 6.8 |
| accent on paper / surface | 14.4 / 13.1 |
| paper on accent | 14.4 |
| paper on level-good / moderate / high / extreme / unknown | 8.6 / 11.3 / 6.9 / 5.8 / 6.3 |

`line` (1.5:1) is for borders only and is not used for text. The fog and grain layers are faint (under 8% strength), so they don't push any of these below AA.

## Type

- **Headings: Oswald** (500–700). Tall, condensed and a little harsh, like a public-warning poster, so headings feel uneasy, while staying clear in capitals at a glance. Its figures are tall, so big readings dominate their panel.
- **Body: Source Sans 3** (400 and 700). Open, plain letter shapes that stay easy to read quickly on a small screen, which is what keeps the advice usable inside the eerie frame.
- **Labels: IBM Plex Mono** (500 and 700). Monospace capitals read like an instrument readout, for the small labels, the date line and category names.

All three are free on Google Fonts.

| Style | Font | Size / line height |
|---|---|---|
| verdict | Oswald 700, capitals, glow | 48 / 52 (60 on wide screens) |
| page-title | Oswald 700, capitals, receding | 36 / 40 (60 on wide screens) |
| section | Oswald 700 | 24 / 30 |
| card-title | Oswald 700 | 20 / 26 |
| reading | Oswald 600 | 48 / 48 |
| body-large | Source Sans 3 400 | 18 / 28 |
| body | Source Sans 3 400 | 16 / 24 |
| label | IBM Plex Mono 700, capitals | 14 / 20 |

**Body text is never smaller than 16px.** The 14px `label` style is only for short uppercase labels (a panel's name, a card's category) and reading times, never for sentences a visitor has to read.

## Warped perspective and atmosphere

These are Tailwind utilities defined in `app/globals.css`:

| Utility | What it does | Used on |
|---|---|---|
| `warp-recede` | Tips the text back (perspective, rotated 30° on its bottom edge) so it recedes like a long street, with a faint acid glow | The page heading on both pages |
| `warp-floor` | A vanishing-point grid of acid-green lines fading into the dark | Behind the page heading |
| `warp-bar` | A black slab behind the top bar, skewed slightly, with an acid-green edge | Top bar |
| `warp-slab` | A black slab behind a card, turned at an angle so the card looks seen from the side; alternate cards lean the other way | Verdict card, condition panels, action cards, check cards, summary boxes, flagged entries |
| `glow` | A soft glow in the text's own colour | Verdict title |

Plus, over the whole page: a slowly drifting fog and a film-grain layer with an occasional flicker. Neither catches clicks.

**Ghosts** (`components/Ghosts.tsx`):
- **Seven drifting ghosts:** long sheets with torn, trailing hems, deep slanted black eye sockets with burning red pupils that pulse, and a long stretched scream. Drawn in `ink` at 30% strength with a soft glow (`ghost-glow`). Each drifts, sways and fades on its own slow loop (`ghost-drift-a`, `-b`, `-c`, 34 to 58 seconds). One pattern flickers: the ghost vanishes and snaps back slightly bigger.
- **The crossing ghost:** a bigger, brighter ghost (`ghost-glow-strong`, 50%) that sweeps right across the top of the page every 30 seconds, bobbing as it goes (`ghost-cross`, `ghost-bob`). It takes about 6 seconds to cross, then it's gone until the next pass.
- **Where they sit:** behind everything, including the cards, so they can never cover a reading or a piece of advice. Text that sits straight on the dark page (the date line, the page heading, the line under it, section headings) has a dark halo (`legible`) so it stays readable when a ghost passes behind it.
- **Access:** hidden from screen readers; never catch clicks. For anyone whose device asks for less motion, the ghosts stand still, the eyes stop pulsing and the crossing ghost doesn't appear.
- **Colour:** the eyes use `haunt` (#FF2A3D), a decoration-only red. It is never used for text or to mean a level.

**Rules for the warp:**
- Never tilt, skew or distort readings, the verdict, advice text, sources or chips. Only headings and backgrounds bend.
- Anyone whose device asks for less motion gets no fog drift, no flicker, still ghosts, no crossing ghost and a flat page heading (`prefers-reduced-motion`).
- The page must never scroll sideways on a phone because of a slab or grid.

## Shape and spacing

- Square corners (`radius-none`) on cards, panels, tiles and the verdict. Only chips get `radius-sm` (2px).
- Spacing steps: `space-1` 4px, `space-2` 8px, `space-4` 16px, `space-6` 24px. Cards and panels use `space-4` padding; the verdict uses `space-6`.
- A level is shown as a thick coloured bar along the top of a panel or tile, never a coloured left border.

## Components

Each part of the site, what it's for, and how it uses the tokens above. Level colours always come with a word; never show a colour alone.

### Top bar
- **For:** knowing which site you're on and moving between the two pages.
- **Looks like:** a `void` (black) bar on a slightly skewed slab (`warp-bar`) with a 2px `accent` edge. The site name on the left in Oswald 700 capitals, 20px, `ink`. Two links on the right, "Today" and "How it's checked", in Source Sans 3 700, 16px, `ink`.
- **Active page:** a 4px `accent` underline under the current link; other links show an `ink` underline on hover.
- **Don't:** add a logo, more links or any other colour.

### Page heading
- **For:** setting the scene before the verdict.
- **Looks like:** centred. The date in `accent` as a `label`; the `page-title` style ("Planning a family day out in London") receding into the distance (`warp-recede`) over the vanishing-point grid (`warp-floor`); one `body-large` line in `muted` underneath, kept flat.

### Verdict card
- **For:** answering the visitor's main question in one glance: outdoor day, outdoor with a backup, or indoor day.
- **Looks like:** a square block filled with the level's `-tint`, with an 8px bar of the full level colour along the top. A tilted `void` slab sits behind it (`warp-slab`). Inside, flat: a `label` ("TODAY IN LONDON"), the `verdict` style title (Oswald 700 capitals, 48px, with `glow`), one `body-large` line saying what it means, then a row of reason chips (`paper` background, ink text, 16px).
- **Level mapping:** Outdoor day = `level-good`; Outdoor, with a backup = `level-moderate`; Indoor day = `level-high`; no verdict = `level-unknown`.
- **Don't:** put anything above it except the page heading. Never shrink the title below 36px on phones.

### Section heading
- **For:** splitting the page into "Right now", "What to do today" and "The next few days".
- **Looks like:** the `section` style (Oswald 700, 24px) with a 2px `primary` rule underneath, `space-6` above.

### Condition panel (heat, air, rain and flood, view check)
- **For:** showing the reading behind the verdict.
- **Looks like:** a square block in the level's `-tint` with a 6px bar of the full level colour on top, and a tilted slab behind it (`warp-slab`). Inside, with `space-4` padding: a `label` name ("HEAT"), the reading in the `reading` style (Oswald 600, 48px) with its unit in 14px `muted`, a level chip, one sentence of detail at 16px, then notes in `muted` at 16px and the reading time at 14px.
- **Chip text:** `paper` (dark) on every level.
- **Grid:** four across on wide screens, two on tablets, one on phones.
- **Must say:** heat and view panels note that their levels are the site's own; the air panel notes it's estimated using the UK index bands.

### Forecast strip
- **For:** choosing which of the next few days to spend outdoors (BBC Weather-style).
- **Looks like:** a row of five square tiles separated by 1px `line` gaps, each with a 6px level bar on top. In each tile: the day (Oswald 700), a weather icon, the weather in words (`muted`), high and low temperatures (high in Oswald 700, low in `muted`), then rain chance, air index and view, each at 16px, and a verdict chip at the bottom.
- **Grid:** five across on wide screens, three on tablets, two on phones.
- **Don't:** colour the whole tile; only the bar and the chip carry the level.

### Action card ("What to do today")
- **For:** telling a family what to do about today's conditions, from an official source (Visit London-style).
- **Looks like:** a square `surface` block with a tilted slab behind it (`warp-slab`) and a 4px top border: `accent` when the action matches today's conditions, `line` when it's an "always applies" tip. Inside: the category as a `label`, plus a small `accent` "For today" chip when matched; the title in the `card-title` style; the summary and a bulleted list of specifics at 16px; condition tags (14px, `paper` background, `line` border, 2px corners); then the source link in `accent` at 16px and "Last checked" in `muted` at 14px.
- **Order:** matched actions first, then the "always applies" tips; up to eight on the page.
- **Don't:** show an action without its source and its "last checked" date.

### Levels table ("How it's checked")
- **For:** explaining what each colour means, Met Office-style.
- **Looks like:** a table with a 2px `primary` rule under the header. Each row has its level's `-tint` background and starts with a level chip ("Green", "Yellow", "Amber", "Red"), then what it means for heat, air and view, and for your day. On phones the table scrolls sideways inside its own box; the page itself never scrolls sideways.
- **Must say:** in bold above the table, that apart from the UK air index bands these levels are the site's own, with links to the official UKHSA and Met Office warnings.

### Summary boxes and the three checks
- **Summary boxes:** three `surface` blocks with a 4px `accent` top border, each with a big number in Oswald 700, 36px, and one line under it.
- **Check cards:** three `surface` blocks with a 4px `primary` top border, each with a `label` ("CHECK 1"), a `card-title`, and one paragraph.

### Flagged entry
- **For:** showing what failed a check, for the record. Never advice.
- **Looks like:** a `surface` block with a 4px `level-unknown` top border: the category `label`, the title, "Why it failed:" in bold with the reason, then the date checked and the source tried in `muted`.
- **Don't:** use the "For today" chip or any level colour other than grey.

### Unavailable state
- **For:** a feed that's down.
- **Looks like:** the panel switches to `level-unknown` with the chip "Unavailable", a dash in place of the reading, and one sentence saying what's missing. If the weather feed is down, the verdict card shows "No verdict right now" and the forecast strip is replaced by one `surface` line saying the forecast is unavailable.
- **Don't:** hide the panel, show an old number, or let the rest of the page break.

### Links
- `accent`, underlined with a small offset. External sources open in a new tab.

## Words

Plain, short and practical, written for a parent: "Indoor day", "Hazy: poor for views", "Have an indoor plan ready". The site's own levels always say they're the site's own, not an official alert.
