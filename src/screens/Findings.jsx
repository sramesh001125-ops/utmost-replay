import React from 'react';
import { getRow, fmt, compare, signed, SAME_LABEL, NOISE_NOTE } from '../data.js';

export default function Findings({ rows }) {
  const g = (c, l, f = 'delay') => getRow(rows, c, l)[f];

  const verdict = (c, l) => {
    const x = compare(g(c, l), g('fixed', l));
    const words = { same: SAME_LABEL, faster: '1 s or more faster', slower: '1 s or more slower' }[x.kind];
    return `${l} ${signed(x.d)} s (${words})`;
  };

  const items = [
    {
      title: 'Drone alone is worse than fixed-time on this corridor.',
      text: `Its data is stale (mean age ${fmt(g('drone x1 (M2)', 'busy', 'stale'), 0)} s with one drone). Average delay with one drone: ${fmt(
        g('drone x1 (M2)', 'busy'), 2
      )} s busy and ${fmt(g('drone x1 (M2)', 'heavy'), 2)} s heavy, against ${fmt(g('fixed', 'busy'), 2)} s and ${fmt(
        g('fixed', 'heavy'), 2
      )} s for fixed-time. Difference to fixed-time: ${verdict('drone x1 (M2)', 'busy')}; ${verdict('drone x1 (M2)', 'heavy')}.`,
    },
    {
      title: 'The pole network is the most accurate, but gives about the same delay as fixed-time.',
      text: `Error in occupied area: ${fmt(g('pole network (M4)', 'busy', 'est_err'), 2)} m² busy and ${fmt(
        g('pole network (M4)', 'heavy', 'est_err'), 2
      )} m² heavy, the lowest in the results. Delay: ${fmt(g('pole network (M4)', 'busy'), 2)} s and ${fmt(
        g('pole network (M4)', 'heavy'), 2
      )} s, against ${fmt(g('fixed', 'busy'), 2)} s and ${fmt(g('fixed', 'heavy'), 2)} s. Difference to fixed-time: ${verdict('pole network (M4)', 'busy')}; ${verdict('pole network (M4)', 'heavy')}.`,
    },
    {
      title: 'The 90 s limit was chosen after seeing the results.',
      text: 'The freshness limit was not fixed in advance. It was picked once the results were visible, so the good result for 90 s is not an independent test.',
    },
    {
      title: 'Vehicle-count control was slightly better than area-based control in this test.',
      text: `Vehicle-count control: ${fmt(g('count', 'busy'), 2)} s busy and ${fmt(g('count', 'heavy'), 2)} s heavy. Area-based control with the true occupied area (perfect sensing): ${fmt(
        g('area_true', 'busy'), 2
      )} s busy and ${fmt(g('area_true', 'heavy'), 2)} s heavy. The extra area information gave no gain here.`,
    },
    {
      title: 'The roadside camera had the lowest delay of all configs, but its area estimate is less accurate than the pole network\'s.',
      text: `Delay: ${fmt(g('roadside(M1)', 'busy'), 2)} s busy and ${fmt(g('roadside(M1)', 'heavy'), 2)} s heavy. Error in occupied area: ${fmt(
        g('roadside(M1)', 'busy', 'est_err'), 2
      )} m² against ${fmt(g('pole network (M4)', 'busy', 'est_err'), 2)} m² for the pole network (busy).`,
    },
    {
      title: 'One corridor, simulated traffic, not field data.',
      text: 'Nothing here shows how these setups would behave on another road or with real vehicles.',
    },
  ];

  return (
    <section>
      <h1>Honest findings</h1>
      <p className="lede">Where the monsters fell short, and what to keep in mind.</p>
      <div className="card findings">
        <ol>
          {items.map((it) => (
            <li key={it.title}>
              <h2>{it.title}</h2>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
        <p className="legend">{NOISE_NOTE}</p>
      </div>
    </section>
  );
}
