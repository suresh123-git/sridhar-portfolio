import { Fragment } from 'react';
import { path } from '../content/profile';

export function Path() {
  return (
    <section className="sec" id="path" aria-labelledby="path-title">
      <div className="w">
        <h2 id="path-title">Career path</h2>
        <dl className="path">
          {path.map(({ dates, text }) => (
            <Fragment key={dates}>
              <dt>{dates}</dt>
              <dd>{text}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
    </section>
  );
}
