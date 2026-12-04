# UTMOST Replay

A small web app that plays back saved traffic-simulation results for a 4 km urban corridor with signal junctions and mixed traffic (55% two-wheelers, 45% cars). It compares four ways of sensing traffic and shows where they helped and where they did not.

Simulation, not field data. The results come from `public/results.json`. There is no backend and no database.

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```

The `dist/` folder can be hosted on any static host.

Live demo: https://utmost-replay.vercel.app


## Licence

MIT. See `LICENSE`.
