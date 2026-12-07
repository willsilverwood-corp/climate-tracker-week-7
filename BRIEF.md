# London Climate Tracker for Visiting Families: Project Brief

## Who it's for

Families with children visiting London, who need to choose which days to spend outdoors and which indoors, and to know when it isn't safe to be outside for long.

## What it does

Shows a visiting family today's heat, air quality and rain in London and tells them whether it's a good day for outdoor plans or an indoor day.

### This week

1. **Today's conditions with a verdict.** Heat, air, and rain panels, each with a plain-language reading and the time it was taken, topped with a clear "outdoor day" or "indoor day" call.
2. **The next few days.** The same verdict for each upcoming day, so families can pick which days to go outdoors.
3. **View check.** Whether today is clear enough for high viewpoints like Primrose Hill or tall buildings, or too foggy, smoggy or hazy.
4. **What to do today.** Family actions that match today's conditions (heat, poor air, heavy rain).
5. **How it's checked.** Where each reading and action comes from, and which entries failed a check, with reasons.

### Later

- All actions page: every checked action, searchable and filterable by category
- Indoor and outdoor place suggestions
- Best time of day (morning vs midday vs afternoon), not just best day
- Best viewpoint day of the week, built on the view check and the multi-day outlook
- Comparison between London and the family's home city

## Where the content comes from

| Content | Source | How often it changes |
|---|---|---|
| Heat (temperature, feels-like, today's peak) | Open-Meteo forecast API, no key | Hourly |
| Rain (today's total, chance of rain) | Open-Meteo forecast API | Hourly |
| River flow vs normal | Open-Meteo flood API (GloFAS model) | Every six hours |
| Visibility (for the view check) | Open-Meteo forecast API, hourly in metres | Hourly |
| Multi-day outlook | Open-Meteo forecast (up to 16 days) and air quality forecast (at least 7 days) | Hourly |
| Air quality, shown on the UK Daily Air Quality Index | Pollutant readings from the Open-Meteo air quality API (PM2.5, PM10, nitrogen dioxide, ozone, sulphur dioxide), converted to the DAQI (1–10; Low 1–3, Moderate 4–6, High 7–9, Very High 10) using Defra's published banding. The overall index is the highest of the five pollutants. Banding source: [Defra UK-AIR: What is the Daily Air Quality Index?](https://uk-air.defra.gov.uk/air-pollution/daqi?view=more-info), checked 2026-12-07. Defra bases each pollutant on a set averaging period (PM2.5 and PM10: 24-hour running mean; ozone: 8-hour running mean; nitrogen dioxide: hourly mean; sulphur dioxide: 15-minute mean). The site will average Open-Meteo's hourly values to match where it can, and say on "How it's checked" that it's an estimate, not Defra's own reading. | Hourly |
| Heat thresholds for the verdict | The site's own "feels like" levels, starting from the study repo's 30°C (hot) and 35°C (warning territory), and labelled on the site as its own levels, not an official alert. Official UK heat-health alerts (yellow, amber, red, from UKHSA and the Met Office) are decided case by case on forecast temperatures plus likely impact, so they can't be recalculated from a temperature; the site links to them instead. Source: [GOV.UK: Heat-Health Alerting system](https://gov.uk/guidance/heat-health-alerting-system), checked 2026-12-07. | Rarely |
| Family actions for "What to do today" | Researched from official London and UK sources with the City Climate Tracker research skill: 20 verified actions in `data/verified.json` and 5 flagged in `data/flagged.json`, across Heat, Air quality, Rain and flooding, Getting around, Parks and outdoor spaces, and Indoor options on bad days. Sources include NHS, GOV.UK (UKHSA, Defra, Environment Agency), the Met Office, London City Hall, Transport for London, The Royal Parks, airTEXT and the museums' own pages. The `air-moderate` and `air-high` tags map to UK index Moderate (4–6) and High or Very High (7–10). | Checked once before launch (2026-12-07). Each action shows its "last checked" date. |

## Out of scope

This week the site won't:

- include the "All actions" page or indoor/outdoor place suggestions (moved to Later)
- handle booking, tickets or opening times for attractions
- cover places outside London
- have accounts, saved trips, alerts or notifications
- offer languages other than English
- give medical advice beyond pointing to official sources

## References

- **bbc.co.uk:** the black top bar with white navigation links, a grid of clean cards with bold headlines, bold plain sans-serif headings (a free font close to the BBC's), mostly white and grey with one accent colour, and the BBC Weather forecast strip (a row of days with icon, temperature and rain chance) for the multi-day outlook. Look and feel only: no BBC name, logo or branding.
- **Met Office (metoffice.gov.uk):** how it explains weather warnings, with colour levels and what each level means.
- **Visit London (visitlondon.com):** how it presents things to do for visitors.

## How we'll know it works

1. Within 10 seconds of the home page loading, can a visitor say whether today is an outdoor day or an indoor day?
2. Can a visitor see the verdict for each of the next few days and pick the best day for an outdoor trip?
3. Can a visitor tell whether today is clear enough for a viewpoint such as Primrose Hill?
4. When heat, air or rain is a problem today, does "What to do today" show at least one family action that matches it?
5. Does every action link to an official London or UK source and show a "last checked" date?
6. Does every reading show the time it was taken?
7. Is the air reading shown on the UK Daily Air Quality Index?
8. If a feed fails, does its panel say "unavailable" while the rest of the page still works?
9. Does the page work on a phone screen?
