import type { CSSProperties } from 'react';
import { workCards } from '../content/work';

const tilted = (degrees: number) => ({ '--r': `${degrees}deg` }) as CSSProperties;

export function Work() {
  return (
    <section className="sec" id="work" aria-labelledby="work-title">
      <div className="w">
        <h2 id="work-title">Selected work</h2>
        <p className="swipe">Swipe to see all {workCards.length} →</p>
        <div className="wk">
          {workCards.map(({ id, title, text, company, label, tilt }) => (
            <article key={id} id={id} className="cd" style={tilted(tilt)}>
              <h3>{title}</h3> {text}
              <p className="by">
                <strong>{company}</strong> · {label}
              </p>
            </article>
          ))}
          <a className="cd peekcd" href="#peek" style={tilted(-0.3)}>
            <strong>Inside the framework.</strong> See the six steps and an example test run.
            <span className="by">Explore the framework ↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
