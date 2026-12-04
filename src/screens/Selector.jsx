import React, { useEffect, useRef, useState } from 'react';
import { SELECTOR_KEYS, BASELINE } from '../configs.js';
import { getRow, fmt, compare, signed, SAME_LABEL, NOISE_NOTE } from '../data.js';

// Illustration only. These numbers shape the picture, they are not recorded data.
const LOOP = 1200; // seconds shown on the timeline
const VISIT = 240; // illustrative gap between drone refreshes
const OUTAGE = [240, 600]; // illustrative drone outage window
const Y_MAX = 660;
const LIMITS = {
  'auto drone+pole, stale<=600s': 600,
  'auto drone+pole, stale<=90s': 90,
  'auto, stale<=90s, 30% outage': 90,
};

const W = 640;
const H = 230;
const PAD = { l: 46, r: 12, t: 14, b: 34 };
const px = (t) => PAD.l + (t / LOOP) * (W - PAD.l - PAD.r);
const py = (a) => H - PAD.b - (a / Y_MAX) * (H - PAD.t - PAD.b);

function ageAt(t, hasOutage) {
  let last = 0;
  for (let v = 0; v <= t; v += VISIT) {
    const out = hasOutage && v >= OUTAGE[0] && v < OUTAGE[1];
    if (!out) last = v;
  }
  return t - last;
}

export default function Selector({ rows }) {
  const [key, setKey] = useState(SELECTOR_KEYS[1]);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [playing, setPlaying] = useState(!reduced);
  const [t, setT] = useState(reduced ? 300 : 0);
  const raf = useRef(0);
  const last = useRef(0);

  const limit = LIMITS[key];
  const hasOutage = key === 'auto, stale<=90s, 30% outage';

  useEffect(() => {
    if (!playing) return undefined;
    const step = (now) => {
      const dt = last.current ? (now - last.current) / 1000 : 0;
      last.current = now;
      setT((p) => (p + dt * 60) % LOOP); // 60 timeline seconds per real second
      raf.current = requestAnimationFrame(step);
    };
    last.current = 0;
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  // Build the age line and the pole-network shading.
  const pts = [];
  const shades = [];
  let shadeStart = null;
  for (let s = 0; s <= LOOP; s += 5) {
    const a = ageAt(s, hasOutage);
    const prev = s === 0 ? 0 : ageAt(s - 5, hasOutage);
    if (a < prev) pts.push(`${px(s).toFixed(1)},${py(prev).toFixed(1)}`); // vertical reset
    pts.push(`${px(s).toFixed(1)},${py(a).toFixed(1)}`);
    const stale = a > limit;
    if (stale && shadeStart === null) shadeStart = s;
    if (!stale && shadeStart !== null) {
      shades.push([shadeStart, s]);
      shadeStart = null;
    }
  }
  if (shadeStart !== null) shades.push([shadeStart, LOOP]);

  const age = ageAt(Math.floor(t), hasOutage);
  const usingPole = age > limit;
  const base = getRow(rows, BASELINE, 'busy');
  const baseH = getRow(rows, BASELINE, 'heavy');
  const busy = getRow(rows, key, 'busy');
  const heavy = getRow(rows, key, 'heavy');

  return (
    <section>
      <h1>The Selector</h1>
      <p className="caption">Where the four sensing models are stitched together</p>
      <p className="lede">
        The controller trusts drone data while it is fresh. When drone data is older than the freshness
        limit, it switches to the pole network.
      </p>

      <div className="tabs" role="group" aria-label="Selector config">
        {SELECTOR_KEYS.map((k) => (
          <button key={k} type="button" aria-pressed={k === key} className={k === key ? 'on' : ''} onClick={() => setKey(k)}>
            {k}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="status-row">
          <span className={`chip ${usingPole ? 'pole' : 'drone'}`} aria-live="polite">
            Now trusting: {usingPole ? 'Pole network' : 'Drone'}
          </span>
          <span>Drone data age: <strong>{Math.round(age)} s</strong> (limit {limit} s)</span>
          <button type="button" className="btn small" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Timeline: drone data age against a ${limit} second limit. Above the limit the system uses the pole network.`}
          className="timeline"
        >
          {shades.map(([a, b]) => (
            <rect key={a} x={px(a)} y={PAD.t} width={px(b) - px(a)} height={H - PAD.t - PAD.b} className="shade" />
          ))}
          <line x1={PAD.l} y1={py(0)} x2={W - PAD.r} y2={py(0)} className="axis" />
          <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={py(0)} className="axis" />
          <line x1={PAD.l} y1={py(limit)} x2={W - PAD.r} y2={py(limit)} className="limit" />
          <text x={W - PAD.r} y={py(limit) - 5} textAnchor="end" className="svg-text">
            freshness limit {limit} s
          </text>
          {hasOutage && (
            <g>
              <rect x={px(OUTAGE[0])} y={H - PAD.b + 4} width={px(OUTAGE[1]) - px(OUTAGE[0])} height="10" className="outage" />
              <text x={(px(OUTAGE[0]) + px(OUTAGE[1])) / 2} y={H - PAD.b + 24} textAnchor="middle" className="svg-text">
                drone outage
              </text>
            </g>
          )}
          <polyline points={pts.join(' ')} className="age-line" fill="none" />
          <line x1={px(t)} y1={PAD.t} x2={px(t)} y2={py(0)} className="cursor" />
          <circle cx={px(t)} cy={py(age)} r="5" className={usingPole ? 'dot pole' : 'dot drone'} />
          <text x={PAD.l - 6} y={PAD.t + 8} textAnchor="end" className="svg-text">age (s)</text>
          <text x={PAD.l} y={H - 4} className="svg-text">time</text>
        </svg>

        <p className="legend">
          <span className="key worse" /> line: age of the latest drone data <span className="key shade-key" /> shaded:
          pole network in use. <em>Illustration only. Refresh gaps and the outage window are drawn for
          explanation, not taken from the results.</em>
        </p>
      </div>

      <div className="card">
        <h2>Recorded results for this config</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Level</th>
                <th scope="col">Average delay (s)</th>
                <th scope="col">Fixed-time (s)</th>
                <th scope="col">Difference to fixed-time</th>
                <th scope="col">Mean data age (s)</th>
                <th scope="col">Drone share of time</th>
              </tr>
            </thead>
            <tbody>
              {[['Busy', busy, base], ['Heavy', heavy, baseH]].map(([name, r, b]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{fmt(r.delay, 2)}</td>
                  <td>{fmt(b.delay, 2)}</td>
                  <td className={`verdict ${compare(r.delay, b.delay).kind}`}>
                    {signed(compare(r.delay, b.delay).d)} s:{' '}
                    {{ same: SAME_LABEL, faster: '1 s or more faster', slower: '1 s or more slower' }[compare(r.delay, b.delay).kind]}
                  </td>
                  <td>{fmt(r.stale, 2)}</td>
                  <td>{Math.round(r.drone_share * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="legend">
          The 90 s limit was chosen after seeing the results.
        </p>
        <p className="legend">{NOISE_NOTE}</p>
      </div>
    </section>
  );
}
