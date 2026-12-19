import type { CSSProperties } from 'react';
import { workCards } from '../content/work';
import { useAutoScroll } from '../hooks/useAutoScroll';

const tilted = (degrees: number) => ({ '--r': `${degrees}deg` }) as CSSProperties;

export function Work() {
  const row = useAutoScroll<HTMLDivElement>();
  return (
    <section className="sec" id="work" aria-labelledby="work-title">
      <div className="w">
        <h2 id="work-title">Selected work</h2>
        <p className="swipe">Swipe to see all {workCards.length} →</p>
        <div className="wk" ref={row}>
          {workCards.map(({ id, area, title, text, company, label, tilt }) => (
            <article key={id} id={id} className="cd" style={tilted(tilt)}>
              <p className="area">{area}</p>
              <h3>{title}</h3> {text}
              <p className="by">
                <strong>{company}</strong> · {label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
