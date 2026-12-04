import React from 'react';

export default function Built() {
  return (
    <section>
      <h1>How it was built with Kiro</h1>
      <p className="lede">Spec first, then code.</p>
      <div className="cards three">
        <article className="card">
          <h2>Specs</h2>
          <p>
            Requirements, design and tasks were written first in <code>.kiro/specs/utmost-replay/</code>.
            The app was built task by task from them.
          </p>
        </article>
        <article className="card">
          <h2>Steering</h2>
          <p>
            A steering file in <code>.kiro/steering/</code> keeps the rules in view: no claims beyond the data,
            no commercial content, the simulation label on every screen.
          </p>
        </article>
        <article className="card">
          <h2>Hook</h2>
          <p>
            One hook checks the README and UI strings for banned words before a commit.
          </p>
        </article>
      </div>
    </section>
  );
}
