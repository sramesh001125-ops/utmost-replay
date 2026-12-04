import React, { useState } from 'react';
import { CONFIGS, BASELINE } from '../configs.js';
import { getRow, fmt, VEHICLE_FIELDS, compare, signed, SAME_LABEL, NOISE_NOTE } from '../data.js';

const AXIS_MAX = 50; // seconds, fixed so busy and heavy are comparable

function Toggle({ label, value, options, onChange }) {
  return (
    <div className="control" role="group" aria-label={label}>
      <span className="control-label">{label}</span>
      <div className="seg">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            className={value === o.value ? 'on' : ''}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Lab({ rows }) {
  const [level, setLevel] = useState('busy');
  const [vehicle, setVehicle] = useState('all');
  const [selected, setSelected] = useState('roadside(M1)');

  const field = VEHICLE_FIELDS[vehicle].field;
  const base = getRow(rows, BASELINE, level)[field];
  const sel = getRow(rows, selected, level);
  const selCmp = compare(sel[field], base);

  return (
    <section>
      <h1>The Lab</h1>
      <p className="lede">
        Average delay per vehicle (seconds) for each sensing config. The dashed line is fixed-time.
      </p>

      <div className="controls">
        <Toggle
          label="Demand level"
          value={level}
          onChange={setLevel}
          options={[
            { value: 'busy', label: 'Busy' },
            { value: 'heavy', label: 'Heavy' },
          ]}
        />
        <Toggle
          label="Vehicles"
          value={vehicle}
          onChange={setVehicle}
          options={[
            { value: 'all', label: 'All' },
            { value: '2W', label: 'Two-wheelers' },
            { value: 'car', label: 'Cars' },
          ]}
        />
        <label className="control">
          <span className="control-label">Sensing config</span>
          <select value={selected} onChange={(e) => setSelected(e.target.value)}>
            {CONFIGS.map((c) => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="card">
        <h2>Average delay: {VEHICLE_FIELDS[vehicle].label.toLowerCase()}, {level}</h2>
        <p className="selected-summary">
          <strong>{CONFIGS.find((c) => c.key === selected).label}:</strong> {fmt(sel[field], 2)} s
          {selected === BASELINE
            ? ' (this is the baseline)'
            : ` (${signed(selCmp.d)} s vs fixed-time${selCmp.kind === 'same' ? `: ${SAME_LABEL}` : ''})`}
        </p>

        <ul className="bars" aria-label="Average delay by config">
          {CONFIGS.map((c) => {
            const r = getRow(rows, c.key, level);
            const v = r[field];
            const cmp = compare(v, base);
            const isSel = c.key === selected;
            const isBase = c.key === BASELINE;
            return (
              <li key={c.key} className={isSel ? 'row sel' : 'row'}>
                <button type="button" className="row-btn" onClick={() => setSelected(c.key)} aria-pressed={isSel}>
                  <span className="row-label">{c.label}</span>
                  <span className="track">
                    <span
                      className={`fill ${isBase ? 'base' : cmp.kind === 'slower' ? 'worse' : cmp.kind === 'faster' ? 'better' : 'same'}`}
                      style={{ width: `${(v / AXIS_MAX) * 100}%` }}
                    />
                    <span className="baseline" style={{ left: `${(base / AXIS_MAX) * 100}%` }} aria-hidden="true" />
                  </span>
                  <span className="row-val">
                    {fmt(v, 2)} s
                    <small>{isBase ? 'baseline' : signed(cmp.d)}</small>
                  </span>
                  {!isBase && cmp.kind === 'same' && <span className="row-note">{SAME_LABEL}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="legend">
          <span className="key worse" /> 1 s or more slower than fixed-time <span className="key better" /> 1 s or
          more faster <span className="key same" /> about the same (within run-to-run noise){' '}
          <span className="key base" /> fixed-time. Axis 0 to {AXIS_MAX} s. n = {sel.n} per row.
        </p>
        <p className="legend">{NOISE_NOTE}</p>
      </div>

      <div className="card">
        <h2>Estimation error and data staleness ({level})</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Config</th>
                <th scope="col">Error in occupied area (m²)</th>
                <th scope="col">Mean data age (s)</th>
                <th scope="col">Drone share of time</th>
              </tr>
            </thead>
            <tbody>
              {CONFIGS.map((c) => {
                const r = getRow(rows, c.key, level);
                return (
                  <tr key={c.key} className={c.key === selected ? 'sel' : ''}>
                    <th scope="row">{c.label}</th>
                    <td>{fmt(r.est_err, 2)}</td>
                    <td>{fmt(r.stale, 2)}</td>
                    <td>{typeof r.drone_share === 'number' ? `${Math.round(r.drone_share * 100)}%` : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="legend">"-" means the value is not reported in the results for that config.</p>
      </div>
    </section>
  );
}
