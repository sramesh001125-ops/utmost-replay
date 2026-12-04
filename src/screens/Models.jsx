import React from 'react';

const MODELS = [
  {
    id: 'M1',
    name: 'Roadside camera at junctions',
    mount: 'Mounted on masts at signal junctions.',
    tag: null,
    pros: [
      'Lowest average delay of all configs in this simulation, for both busy and heavy demand.',
      'Sees each junction directly.',
    ],
    cons: [
      'Only sees what is near the junctions it is mounted at.',
      'Error in occupied area (5.93 m² busy, 8.35 m² heavy) is higher than the pole network.',
    ],
  },
  {
    id: 'M2',
    name: 'Drone shuttling the corridor',
    mount: 'Flies along the corridor, visiting one stretch at a time.',
    tag: null,
    pros: ['Can view any part of the corridor without fixed equipment along it.', 'A second drone cut mean data age in this simulation.'],
    cons: [
      'Data gets old while the drone is elsewhere: mean age 226.78 s with one drone, 129.98 s with two.',
      'Used alone it was slower than fixed-time on this corridor.',
    ],
  },
  {
    id: 'M3',
    name: 'Broadcast receive-only',
    mount: 'A receiver listens to broadcast signals and does not transmit.',
    tag: 'Not simulated',
    pros: ['Described only. No results are shown for it.'],
    cons: ['Described only. No results are shown for it.'],
  },
  {
    id: 'M4',
    name: 'Slim pole network',
    mount: 'Slim poles along the corridor pass vehicle counts from pole to pole.',
    tag: null,
    pros: [
      'Lowest error in occupied area in the results (1.04 m² busy, 1.36 m² heavy).',
      'Gives the controller a fallback when drone data is old.',
    ],
    cons: [
      'Delay was about the same as fixed-time.',
      'Needs poles installed along the corridor.',
    ],
  },
];

export default function Models() {
  return (
    <section>
      <h1>Models and mounting</h1>
      <p className="lede">Four sensing monsters. Numbers come from the saved simulation results.</p>
      <div className="cards two">
        {MODELS.map((m) => (
          <article className="card model" key={m.id}>
            <h2>
              <span className="mid">{m.id}</span> {m.name}
              {m.tag && <span className="tag">{m.tag}</span>}
            </h2>
            <p className="mount"><strong>Mounting:</strong> {m.mount}</p>
            <h3>Pros</h3>
            <ul>{m.pros.map((p) => <li key={p}>{p}</li>)}</ul>
            <h3>Cons</h3>
            <ul>{m.cons.map((c) => <li key={c}>{c}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
