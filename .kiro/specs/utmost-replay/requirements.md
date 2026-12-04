# Requirements: UTMOST Replay

A small static web app that replays saved traffic-simulation results for a 4 km urban corridor with signal junctions and mixed traffic (55% two-wheelers, 45% cars). Kiroween theme, Frankenstein category: four sensing "monsters" stitched into one traffic controller, plus a selector that decides which one to trust.

## Scope

- React + Vite, static build, no backend, no database.
- Data comes only from `/public/results.json` (fields: `config`, `level`, `n`, `delay`, `delay_2W`, `delay_car`, `qmax`, `est_err`, `stale`, `drone_share`).
- Out of scope: live data, user accounts, any commercial content.

## Glossary

- **Level**: demand level, `busy` or `heavy`.
- **Config**: a control or sensing configuration (a `config` value in the data).
- **Baseline**: the `fixed` (fixed-time) config at the same level.
- **Selector**: the rule that uses drone data while it is fresh and falls back to the pole network when it is older than the freshness limit.

## Requirements

### R1 Global rules
1. Every screen SHALL show the text "Simulation, not field data".
2. The UI SHALL NOT contain commercial or pricing content. The words price, fee, charge and revenue SHALL NOT appear in the README or UI strings.
3. The UI SHALL NOT make claims beyond what `results.json` shows.
4. The layout SHALL work on a phone-width screen (320 px and up) without horizontal page scrolling.
5. Colours SHALL keep charts readable (text contrast, bars distinguishable without relying on colour alone).
6. The visual style SHALL be light, dark-humour Halloween.

### R2 Landing
1. The screen SHALL show the logo text "UTMOST", a tagline and a one-line description.
2. It SHALL have buttons "Open the lab" and "How it was built with Kiro".
3. It SHALL show three cards titled "What is it", "What can I do" and "Where next".

### R3 Lab
1. The user SHALL pick a demand level (busy or heavy) and a sensing config.
2. A bar chart SHALL show average delay per config, with fixed-time drawn as the baseline.
3. A toggle SHALL switch the delay between two-wheeler and car (and an all-vehicles view).
4. A table SHALL show estimation error (m2) and data staleness (s). Values absent from the data SHALL be shown as "-" with a note.

5. Noise rule: a bar whose delay differs from fixed-time by less than 1.0 s (absolute) SHALL be neutral grey and labelled "about the same (within run-to-run noise)". Green SHALL be used only for 1.0 s or more faster, orange only for 1.0 s or more slower.
6. Under the chart legend, the line "Differences under 1 s are within run-to-run noise (standard error about 0.2 to 0.7 s over 10 runs)." SHALL appear.

### R4 The Selector
1. The screen SHALL present the configs "auto drone+pole, stale<=600s", "auto drone+pole, stale<=90s" and "auto, stale<=90s, 30% outage".
2. A simple animated timeline SHALL show that when drone data is older than the freshness limit, the system switches to the pole network.
3. The timeline SHALL be labelled as an illustration. Recorded values (delay, mean staleness, drone share) SHALL come from the data.
4. Animation SHALL be pausable and SHALL respect reduced-motion settings.
5. Differences to fixed-time SHALL follow the noise rule in R3.5 and show the noise line from R3.6.

### R5 Honest findings
A fixed panel SHALL list these results:
1. Drone alone is worse than fixed-time on this corridor because its data is stale.
2. The pole network is the most accurate but gives about the same delay as fixed-time.
3. The 90 s limit was chosen after seeing the results.
4. Vehicle-count control was slightly better than area-based control in this test (32.33 vs 33.34 s busy, 34.45 vs 38.42 s heavy).
5. The roadside camera had the lowest delay of all configs (29.24 s busy, 31.70 s heavy), but its occupied-area estimate error is larger than the pole network's (5.93 vs 1.04 m2 busy).
6. One corridor, simulated traffic, not field data.

Delay comparisons with fixed-time in this panel SHALL follow the noise rule in R3.5 and the panel SHALL show the noise line from R3.6.

### R6 Models and mounting
One text-only card per model with pros and cons: (1) roadside camera at junctions, (2) drone shuttling the corridor, (3) broadcast receive-only (described only, shown as "not simulated"), (4) slim pole network passing vehicle counts pole to pole.

### R7 Project hygiene
1. A README SHALL contain a short plain description only, with no algorithm details.
2. A steering file SHALL record these rules.
3. One hook SHALL check the README and UI strings for the banned words before a commit.
4. A MIT `LICENSE` file (copyright S Ramesh (RaMYOS), 2026) SHALL be at the repo root. The `.kiro/` folder SHALL be committed and not listed in `.gitignore`.
5. The README SHALL have a short "Run locally" section.
6. `npm run build` SHALL produce a deploy-ready `dist/` folder that works from any path (relative asset paths).
