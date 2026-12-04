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
