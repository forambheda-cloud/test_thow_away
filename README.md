# EY Strategy Proposal — Interactive Web App

An HTML-only, self-contained pitch application (no PowerPoint) for the EY proposal
to **Meridian Industrials** (an illustrative diversified industrials / auto-components
manufacturer). Built to EY's PowerPoint Branding System — EY Yellow used only to
highlight, charcoal/grey for structure, spectrum reserved for covers, dividers and
statement moments.

> **All figures are synthetic and illustrative.** Swap in real client data before a
> live pitch (see *Editing the data* below).

## The four sections

1. **Our understanding of you** — Meridian's context: revenue & product mix, geography,
   headcount, **manpower cost as % of revenue** trend vs peers, and industry vs
   company-specific challenges, each tagged to its source (meeting notes, annual report,
   LinkedIn, media).
2. **Why EY** — credentials stats, differentiators, anonymised case studies with
   quantified impact, and the core team.
3. **Org Diagnostic Compass** — a *live* interactive diagnostic (the centrepiece):
   an organisation-health radar, an Org Health Index gauge, per-dimension ambition
   sliders, a current/peer/target benchmark view, and a value-vs-ease priority matrix.
   Drag any dimension's ambition and the health index and **total value at stake**
   recompute in real time.
4. **Our approach & methodology** — four-phase plan, indicative timeline (Gantt),
   value-capture curve, governance model and deliverables.

## Adding context (optional, discreet)

Section 1 has a quiet **"Add context"** link. Paste qualitative notes from client
conversations and the app (entirely in-browser — nothing is uploaded) uses them to
**add nuance to the existing analysis** — it is never announced as its own section:

- it reads the notes for the themes they raise (people cost, structure, talent,
  operating model, digital, leadership) and quietly appends the relevant verbatim
  line to the matching number-led card;
- it swaps the editorial pull-quotes for ones captured from the notes, attributed
  neutrally.

**The context is qualitative only — it never changes any figure.** The numbers are
fixed facts; the notes only shape which points the storyline leans on. Applied
context persists across reloads (localStorage); **Reset to demo** clears it. Use the
**Load example** link in the modal to see it work. `exampleNotes` lives in
`assets/js/data.js`; the detection logic is in `assets/js/notes.js`.

## Running it

No build step. Any of these work:

```bash
# Option A — just open the file
open index.html            # macOS  (or double-click it)

# Option B — serve locally (nicer for presenting)
npx http-server . -p 8123  # then visit http://127.0.0.1:8123
# or:  python3 -m http.server 8123
```

Best viewed full-screen in a modern browser. It is responsive (works on a laptop or a
tablet in the room) and print-friendly (File → Print / Save as PDF renders cleanly).

## File structure

```
index.html            # structure, nav, section scaffolding, mount points
assets/css/fonts.css  # self-contained (base64) Fraunces + Space Grotesk webfonts
assets/css/ey.css     # the EY design system (colours, type, components, charts)
assets/js/data.js     # ALL content lives here  ← edit this to use real data
assets/js/charts.js   # dependency-free SVG charts (radar, gauge, line, bubble, gantt…)
assets/js/app.js      # rendering + the interactive Compass logic
```

**Art direction:** a cinematic dark theme — deep charcoal with EY-yellow accents
and spectrum light, an editorial serif (**Fraunces**) for display headlines and a
grotesk (**Space Grotesk**) for numerals and UI, with the data charts presented as
bright white "spotlight" panels floating on the dark. Fonts are base64-embedded so
it works fully offline. The chart palette stays validated for those white surfaces.

## Editing the data (use your real client data)

Everything shown is defined in **`assets/js/data.js`** — no need to touch the app logic.

- `meta` — client name, date, subtitle, confidentiality line.
- `understanding` — profile, hero stats, revenue mix, geography, manpower-cost trend,
  headcount, industry challenges, client challenges (with `source` + `tag`), voices, sources.
- `whyEy` — stats, differentiators, `cases` (challenge / approach / impacts), team.
- `compass.dimensions` — for each dimension: `current`, `benchmark` (peer median),
  `target` (EY recommended), `value` (₹ Cr at stake), and the underlying `metrics`.
  The Org Health Index is the mean of the dimension scores; total value at stake is the
  sum of per-dimension value, scaled by how much of each gap the set ambition closes.
- `approach` — principles, `phases` (with `start`/`span` in weeks for the Gantt),
  `valueCurve`, `governance`, `deliverables`.

Source tags map to a colour/icon automatically: `notes`, `report`, `linkedin`, `media`.

## Notes for a live pitch

- **Remove the "synthetic data" ribbon:** it is honest scaffolding for the demo. Delete
  the `<div class="demo-ribbon">…</div>` block in `index.html` (or dismiss it with the ✕)
  once real data is in.
- **Currency:** figures are in ₹ Cr / ₹ L (Indian crore / lakh). Change in `data.js`.
- **Branding:** the EY beam mark is an approximation for this mock. For a production
  deck, replace the inline `<svg>` marks in `index.html` with the official EY logo asset.

## Design system (from the EY branding reference)

- **EY Yellow `#FFE600`** — emphasis only (active nav, target polygon, key numbers,
  selected markers). Never decoration.
- **Ink `#1A1A24` / `#2E2E38`** and **greys `#747480 / #C4C4CD / #E9E9F3 / #F6F6FA`** —
  reading surfaces and structure.
- **Data-viz accents** (`#188CE5 #27ACAA #FF6D00 #8B5CF6 #EC4899`) — categorical
  separation only, validated for colour-blind separation and light-surface contrast;
  green/amber/red reserved for status.
- **Type:** EYInterstate with Segoe UI / Arial fallback.
- **Spectrum** dark gradients reserved for the cover, section dividers and statement pages.
