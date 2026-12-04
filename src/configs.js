// Config keys must match the `config` values in public/results.json.
export const CONFIGS = [
  { key: 'fixed', label: 'Fixed-time signals (baseline)', short: 'Fixed-time' },
  { key: 'count', label: 'Vehicle-count control', short: 'Vehicle count' },
  { key: 'area_true', label: 'Area-based control, true occupied area (perfect sensing)', short: 'Area-based (true area)' },
  { key: 'roadside(M1)', label: 'Roadside camera (M1)', short: 'Camera M1' },
  { key: 'drone x1 (M2)', label: 'Drone alone, 1 drone (M2)', short: 'Drone x1' },
  { key: 'drone x2 (M2)', label: 'Drone alone, 2 drones (M2)', short: 'Drone x2' },
  { key: 'pole network (M4)', label: 'Pole network (M4)', short: 'Pole M4' },
  { key: 'auto drone+pole, stale<=600s', label: 'auto drone+pole, stale<=600s', short: 'Auto 600 s' },
  { key: 'auto drone+pole, stale<=90s', label: 'auto drone+pole, stale<=90s', short: 'Auto 90 s' },
  { key: 'auto, stale<=90s, 30% outage', label: 'auto, stale<=90s, 30% outage', short: 'Auto 90 s outage' },
];

export const SELECTOR_KEYS = [
  'auto drone+pole, stale<=600s',
  'auto drone+pole, stale<=90s',
  'auto, stale<=90s, 30% outage',
];

export const BASELINE = 'fixed';

export const labelOf = (key) => CONFIGS.find((c) => c.key === key)?.label ?? key;
