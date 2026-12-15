import type { ReactNode } from 'react';
import { terms } from '../content/profile';
import { LifecycleCard } from './LifecycleCard';

function Term({ tip, children }: { tip: string; children: ReactNode }) {
  return (
    <mark className="tip" tabIndex={0} data-tip={tip}>
      {children}
      <span className="sr"> ({tip})</span>
    </mark>
  );
}

export function About() {
  return (
    <section className="sec" id="about" aria-labelledby="about-title">
      <div className="w">
        <h2 id="about-title">About</h2>
        <div className="about">
          <div className="about-text">
            <p className="intro">
              I test <Term tip={terms.compliance}>Australian payroll compliance</Term> and HR platforms. I design the
              automation, own quality across UI, API, mobile and partner apps, and work with a global team on release
              decisions.
            </p>
            <p>
              Domain depth across <Term tip={terms.stp}>STP Phase 2</Term>,{' '}
              <Term tip={terms.superstream}>SuperStream</Term>, <Term tip={terms.payrollTax}>payroll tax</Term>,{' '}
              <Term tip={terms.awards}>award rules</Term> and <Term tip={terms.ato}>ATO reporting</Term>.
            </p>
            <p>
              I joined <a href="#framework">Payroo</a> in January 2026 as its only QA engineer, and own testing from
              requirement to release. Before that, at{' '}
              <a href="#akrivia">Akrivia HCM</a>, I grew from testing intern to SDET and became the point of contact for
              four HR modules.
            </p>
            <p className="hint">Hover over or tap a highlighted term to see its definition.</p>
          </div>
          <div className="hl">
            <LifecycleCard />
          </div>
        </div>
      </div>
    </section>
  );
}
