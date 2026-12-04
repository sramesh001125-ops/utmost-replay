# Design: UTMOST Replay

## Stack
React 18 + Vite. No router library, no chart library, no state library. Charts are plain HTML/CSS bars and one inline SVG.

## Structure
```
public/results.json        saved results (fetched at start)
src/main.jsx               entry
src/App.jsx                header, hash navigation, footer, data loading
src/data.js               fetch + lookup helpers
src/configs.js             config keys, friendly labels, short notes
src/screens/Landing.jsx
src/screens/Lab.jsx
src/screens/Selector.jsx
src/screens/Findings.jsx
src/screens/Models.jsx
src/screens/Built.jsx      target of "How it was built with Kiro"
src/styles.css
scripts/check-words.sh     banned-word check used by the hook
```

## Navigation
Hash routes (`#/`, `#/lab`, `#/selector`, `#/findings`, `#/models`, `#/built`). Hash routing needs no server rewrite rules, so `dist/` deploys on any static host. Vite `base: './'` keeps asset paths relative.

## Global banner
`App` renders a "Simulation, not field data" badge in the header on every screen (R1.1), so no screen can omit it.

## Data
`results.json` is fetched once. `get(config, level)` returns a row. Missing fields (`est_err`, `stale`) render as "-" with a footnote. Findings numbers are read from the data, not typed in.

Confirmed meanings: `area_true` is area-based control using the true occupied area (perfect sensing), `count` is vehicle-count control, `fixed` is fixed-time signals. `n` is shown as "n = 10 per row" without further interpretation.

## Lab
- Level toggle (busy/heavy), vehicle toggle (all / two-wheeler / car), config select.
- Chart: one horizontal bar per config, scale fixed at 0-50 s so both levels compare. A vertical baseline line marks the fixed-time value for the chosen vehicle view. Each row prints its value and the difference to baseline, so meaning does not depend on colour. The selected config has a thick outline.
- Table: est_err (m2), stale (s), drone share, for the chosen level.

## Noise rule
`compare(value, baseline)` in `data.js` returns `same` when the absolute difference, rounded to 0.01 s, is under 1.0 s, otherwise `faster` or `slower`. Lab bars, the Selector results table and the Honest findings text all use it, so the rule lives in one place. `same` bars are neutral grey with a text label, green is for `faster` and orange for `slower`. The shared note text (`NOISE_NOTE`) sits under the chart legend and on the other two screens.

## Selector
Three config buttons. For the chosen one, show recorded delay (busy and heavy), mean staleness and drone share from data. An SVG timeline plots drone data age against a freshness limit (600 s or 90 s). A cursor moves along it with `requestAnimationFrame`. When age is above the limit, the segment is shaded and the status chip reads "Pole network". For the outage config, an outage window stops drone refreshes. Timeline numbers (visit interval, outage window) are illustrative and labelled so. Pause button; reduced-motion users start paused.

## Honest findings
Static panel with six items. Items with numbers read them from the data.

## Models
Array of four model objects rendered as cards. Broadcast has a "Not simulated" tag and no numbers.

## Style
Cream background, deep purple text, pumpkin orange accent, Frankenstein green for the selected state, dashed "stitch" borders. Dark scheme via `prefers-color-scheme`. Bar colours: orange for configs, green for the selected one, grey for baseline, all labelled with text.

## Banned-word hook
A `PreToolUse` hook on `execute_bash` runs `scripts/check-words.sh`. The script only acts when the command contains `git commit`, then greps README.md, index.html and `src/` for the whole words price, fee, charge, revenue (case-insensitive, plural allowed). A match exits 2 and blocks the commit.
