import { useEffect, useState } from 'react';

export function useResults() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}results.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`results.json: HTTP ${r.status}`);
        return r.json();
      })
      .then(setRows)
      .catch((e) => setError(e.message));
  }, []);

  return { rows, error };
}

export const getRow = (rows, config, level) =>
  rows.find((r) => r.config === config && r.level === level);

export const fmt = (v, digits = 1) =>
  typeof v === 'number' ? v.toFixed(digits) : '-';

export const VEHICLE_FIELDS = {
  all: { field: 'delay', label: 'All vehicles' },
  '2W': { field: 'delay_2W', label: 'Two-wheelers' },
  car: { field: 'delay_car', label: 'Cars' },
};

// Noise rule: a difference to fixed-time under 1.0 s (absolute) counts as "about the same".
export const NOISE_LIMIT = 1.0;
export const SAME_LABEL = 'about the same (within run-to-run noise)';
export const NOISE_NOTE =
  'Differences under 1 s are within run-to-run noise (standard error about 0.2 to 0.7 s over 10 runs).';

export function compare(value, baseline) {
  const d = value - baseline;
  const rounded = Math.round(Math.abs(d) * 100) / 100;
  const kind = rounded < NOISE_LIMIT ? 'same' : d < 0 ? 'faster' : 'slower';
  return { d, kind };
}

export const signed = (d) => `${d > 0 ? '+' : d < 0 ? '-' : ''}${Math.abs(d).toFixed(2)}`;
