---
inclusion: always
---

# UTMOST Replay rules

- Stack: React + Vite, static build only. No backend, no database, no chart library.
- Data comes only from `public/results.json`. Do not invent numbers. Do not claim more than the data shows.
- Show "Simulation, not field data" on every screen.
- No commercial or pricing content anywhere. Never use the words price, fee, charge or revenue in the README or UI strings.
- The README is a short plain description only. No algorithm details.
- Keep the layout usable on a phone (320 px and up).
- Style: light, dark-humour Halloween, but charts stay readable. Never rely on colour alone.
- The negative results panel on the findings screen is fixed. Do not soften or remove items.
- Noise rule: any delay difference to fixed-time under 1.0 s (absolute) is shown in neutral grey as "about the same (within run-to-run noise)". Green only for 1.0 s or more faster, orange only for 1.0 s or more slower. Use `compare()` in `src/data.js`, and show the note "Differences under 1 s are within run-to-run noise (standard error about 0.2 to 0.7 s over 10 runs)." on the Lab, Selector and findings screens.
- Keep `.kiro/` committed. Never add it to `.gitignore`.
- Broadcast receive-only is described only and shown as "not simulated".
- Specs live in `.kiro/specs/utmost-replay/`. Update them when scope changes.
