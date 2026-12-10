# London Climate Tracker

A one-page site for **families with children visiting London**. It answers one question fast: is today an outdoor day or an indoor day? Then it shows the heat, air, rain and view readings behind that call, the next few days, and checked family actions from official sources.

## Overview

Parents read this on a phone, often outside, in a hurry, with children to manage. So the design does three things:

1. **The verdict comes first and is big.** "Outdoor day", "Outdoor, with a backup" or "Indoor day" is the largest text on the page, on a coloured block a visitor can read at a glance.
2. **Levels look like official UK warnings.** Green, yellow, amber and red follow the Met Office idea of warning colours, so the meaning is familiar. Every level also has a word next to it ("Hot", "Hazy", "Indoor day"), so colour is never the only signal.
3. **Everything else is calm.** Mostly white and grey, black for structure, and one blue accent. No decoration competes with the readings.

### What we borrowed, and from where

- **BBC (bbc.co.uk):** a black top bar with white navigation links; content in square, clean blocks with bold headlines; bold, plain sans-serif headings; mostly white and grey with one accent; and the BBC Weather idea of a forecast strip (a row of days with icon, temperatures and rain chance). We borrow the look and feel only: no BBC name, logo or branding anywhere.
- **Met Office (metoffice.gov.uk):** warning levels explained with colours, and a plain line saying what each level means.
- **Visit London (visitlondon.com):** things to do presented as cards a visitor can scan: a category label, a bold title, a short summary, then the specifics.

## Colours (named by their job)

| Token | Value | Job |
|---|---|---|
| `paper` | #FFFFFF | Page background |
| `ink` | #141414 | All headings, body text and readings |
| `muted` | #545658 | Secondary text: times, sources, "last checked", notes |
| `primary` | #000000 | The top bar and the rule under section headings |
| `accent` | #0F5EA8 | Links, the date line, the active-page marker, "For today" labels |
| `line` | #DCDCDC | Borders and dividers (never text) |
| `surface` | #F2F2F2 | Card backgrounds, one step off paper |

**Level colours** (status only, never decoration): `level-good` green, `level-moderate` yellow, `level-high` amber, `level-extreme` red and `level-unknown` grey, each with a `-tint` for the panel background.

### Usage notes

- **paper:** the ground for everything. Keep large areas paper; it's what makes the coloured verdict stand out.
- **ink:** use for every word a visitor needs in order to decide their day, including the text on yellow and amber chips.
- **muted:** only for supporting detail (reading times, sources, "last checked", "this is the site's own level"). If removing it would change a family's plan, it should be ink.
- **primary:** structure only: the top bar and section rules. Only paper-coloured text goes on it.
- **accent:** the single highlight colour, for links and "for today" markers. It never means good or bad; that's the job of the level colours.
- **line:** hairlines and gaps between tiles. It fails as text, so never use it for words.
- **surface:** behind action cards and the "unavailable" panel, so cards read as blocks on paper.
- **Level colours:** a full-strength level colour fills the bar on top of a panel or tile and the small chip; its `-tint` fills the panel behind the text. Green and red chips take paper text; yellow and amber chips take ink. Grey (`level-unknown`) always comes with the word "Unavailable".

### Contrast (WCAG AA)

Every text colour passes AA (4.5:1) on every background it's used on:

| Text on background | Ratio |
|---|---|
| ink on paper / surface | 18.4 / 16.5 |
| ink on any level tint | 15.1 to 17.1 |
| muted on paper / surface | 7.4 / 6.6 |
| muted on any level tint | 6.0 to 6.8 |
| accent on paper / surface | 6.6 / 5.9 |
| paper on primary / accent | 21.0 / 6.6 |
| paper on level-good / level-extreme / level-unknown | 5.4 / 5.9 / 5.1 |
| ink on level-moderate / level-high | 11.7 / 6.2 |

`line` (1.4:1) is for borders only and is not used for text.

## Type

- **Headings: Inter** (700–800). Its heavy weights stay crisp and compact at large sizes, which gives the punchy BBC-style headline and makes the verdict and big readings land at a glance. Its numbers are even-width, so readings line up.
- **Body: Source Sans 3** (400 and 700). Its open, friendly letter shapes are close in spirit to the BBC's own sans and stay easy to read quickly on a small screen.

Both are free on Google Fonts. The BBC's own typeface is proprietary and is not used.

| Style | Font | Size / line height |
|---|---|---|
| verdict | Inter 800 | 48 / 52 |
| page-title | Inter 700 | 36 / 40 |
| section | Inter 700 | 24 / 30 |
| card-title | Inter 700 | 20 / 26 |
| reading | Inter 700 | 40 / 44 |
| body-large | Source Sans 3 400 | 18 / 28 |
| body | Source Sans 3 400 | 16 / 24 |
| label | Source Sans 3 700 | 14 / 20 |

**Body text is never smaller than 16px.** The 14px `label` style is only for short uppercase labels (a panel's name, a card's category) and reading times, never for sentences a visitor has to read.

## Shape and spacing

- Square corners (`radius-none`) on cards, panels, tiles and the verdict, like the BBC's blocks. Only chips get `radius-sm` (2px).
- Spacing steps: `space-1` 4px, `space-2` 8px, `space-4` 16px, `space-6` 24px. Cards and panels use `space-4` padding; the verdict uses `space-6`.
- A level is shown as a thick coloured bar along the top of a panel or tile, never a coloured left border.

## Components

Each part of the site, what it's for, and how it uses the tokens above. Level colours always come with a word; never show a colour alone.

### Top bar
- **For:** knowing which site you're on and moving between the two pages.
- **Looks like:** a full-width `primary` (black) bar. The site name on the left in Inter 800, 18px, `paper`. Two links on the right, "Today" and "How it's checked", in Source Sans 3 700, 16px, `paper`.
- **Active page:** a 4px `accent` underline under the current link; other links show a `paper` underline on hover.
- **Don't:** add a logo, more links or any other colour. No BBC name or branding.

### Page heading
- **For:** setting the scene before the verdict.
- **Looks like:** the date in `accent`, 14px bold; the `page-title` style ("Planning a family day out in London"); one `body-large` line in `muted` underneath.

### Verdict card
- **For:** answering the visitor's main question in one glance: outdoor day, outdoor with a backup, or indoor day.
- **Looks like:** a square block filled with the level's `-tint`, with an 8px bar of the full level colour along the top. A `label` ("TODAY IN LONDON"), the `verdict` style title (Inter 800, 48px), one `body-large` line saying what it means, then a row of reason chips (`paper` background, ink text, 16px).
- **Level mapping:** Outdoor day = `level-good`; Outdoor, with a backup = `level-moderate`; Indoor day = `level-high`; no verdict = `level-unknown`.
- **Don't:** put anything above it except the page heading. Never shrink the title below 36px on phones.

### Section heading
- **For:** splitting the page into "Right now", "What to do today" and "The next few days".
- **Looks like:** the `section` style (Inter 700, 24px) with a 2px `primary` rule underneath, `space-6` above.

### Condition panel (heat, air, rain and flood, view check)
- **For:** showing the reading behind the verdict.
- **Looks like:** a square block in the level's `-tint` with a 6px bar of the full level colour on top. Inside, with `space-4` padding: a `label` name ("HEAT"), the reading in the `reading` style (Inter 700, 40px) with its unit in 14px `muted`, a level chip, one sentence of detail at 16px, then notes in `muted` at 16px and the reading time at 14px.
- **Chip text:** `paper` on good, extreme and unknown; `ink` on moderate and high.
- **Grid:** four across on wide screens, two on tablets, one on phones.
- **Must say:** heat and view panels note that their levels are the site's own; the air panel notes it's estimated using the UK index bands.

### Forecast strip
- **For:** choosing which of the next few days to spend outdoors (BBC Weather-style).
- **Looks like:** a row of five square tiles separated by 1px `line` gaps, each with a 6px level bar on top. In each tile: the day (Inter 700), a weather icon, the weather in words (`muted`), high and low temperatures (high in Inter 700, low in `muted`), then rain chance, air index and view, each at 16px, and a verdict chip at the bottom.
- **Grid:** five across on wide screens, three on tablets, two on phones.
- **Don't:** colour the whole tile; only the bar and the chip carry the level.

### Action card ("What to do today")
- **For:** telling a family what to do about today's conditions, from an official source (Visit London-style).
- **Looks like:** a square `surface` block with a 4px top border: `accent` when the action matches today's conditions, `line` when it's an "always applies" tip. Inside: the category as a `label`, plus a small `accent` "For today" chip when matched; the title in the `card-title` style; the summary and a bulleted list of specifics at 16px; condition tags (14px, `paper` background, `line` border, 2px corners); then the source link in `accent` at 16px and "Last checked" in `muted` at 14px.
- **Order:** matched actions first, then the "always applies" tips; up to eight on the page.
- **Don't:** show an action without its source and its "last checked" date.

### Levels table ("How it's checked")
- **For:** explaining what each colour means, Met Office-style.
- **Looks like:** a table with a 2px `primary` rule under the header. Each row has its level's `-tint` background and starts with a level chip ("Green", "Yellow", "Amber", "Red"), then what it means for heat, air and view, and for your day. On phones the table scrolls sideways inside its own box; the page itself never scrolls sideways.
- **Must say:** in bold above the table, that apart from the UK air index bands these levels are the site's own, with links to the official UKHSA and Met Office warnings.

### Summary boxes and the three checks
- **Summary boxes:** three `surface` blocks with a 4px `accent` top border, each with a big number in Inter 700, 36px, and one line under it.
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
