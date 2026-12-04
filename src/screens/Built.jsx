import React from 'react';

const ITEMS = [
  {
    title: 'Spec-driven development',
    body: 'Requirements, design and tasks were written first and the app was built from them.',
  },
  {
    title: 'The steering file',
    body: 'A steering file keeps the project rules in view: no claims beyond the data, no commercial content, the simulation label on every screen.',
  },
  {
    title: 'The pre-commit hook',
    body: 'One hook checks the README and UI strings for banned words before a commit.',
  },
  {
    title: 'The GitHub Actions workflow',
    body: 'Kiro built the workflow that builds the app on every push.',
  },
  {
    title: 'Vibe coding for late fixes',
    body: 'Late changes, such as the one-second noise rule on the charts, were made in conversation.',
  },
];

export default function Built() {
  return (
    <section>
      <h1>How it was built with Kiro</h1>
      <p className="lede">Spec first, then code.</p>
      <div className="cards three">
        {ITEMS.map((i) => (
          <article className="card" key={i.title}>
            <h2>{i.title}</h2>
            <p>{i.body}</p>
          </article>
        ))}
      </div>
      <p className="lede">
        The specs, steering file and hook are in the <code>.kiro</code> folder of the repository.
      </p>
    </section>
  );
}
