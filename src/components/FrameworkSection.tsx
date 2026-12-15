import { frameworkSteps } from '../content/work';
import { useReveal } from '../hooks/useReveal';
import { CodeLines, type Line } from './CodeLines';
import { Steps } from './Steps';

// Invented for this site. Do not replace with data or defects from a real employer.
const output: Line[] = [
  ['cmd', '$ npx playwright test superannuation'],
  ['dim', 'Running 4 tests using 2 workers'],
  ['dim', ''],
  ['ok', '  ✓ Super on ordinary pay is shown'],
  ['ok', '  ✓ Super on annual leave is shown'],
  ['ok', '  ✓ Fund details are present'],
  ['no', '  ✘ Super uses the current 12% rate'],
  ['dim', ''],
  ['no', '    Error: super on $1,140.00 does not match'],
  ['exp', '      Expected: "$136.80"'],
  ['exp', '      Received: "$131.10"'],
  ['dim', ''],
  ['dim', '  3 passed, 1 failed'],
];

export function FrameworkSection() {
  const { shown, replay } = useReveal(output.length, 300);
  return (
    <section className="peek" id="peek" aria-labelledby="peek-title">
      <div className="w">
        <h2 id="peek-title">Inside the Playwright framework</h2>
        <p className="lede">
          How a test goes from a row of data to a tracked defect, in six steps.
        </p>
        <Steps steps={frameworkSteps} />
        <div className="tw win term">
          <div className="hd">
            <span>Terminal</span>
            <button type="button" className="rp2" onClick={replay}>
              Replay run
            </button>
          </div>
          <pre tabIndex={0} role="region" aria-label="Example Playwright run">
            <CodeLines lines={output} shown={shown} />
          </pre>
        </div>
        <p className="sm">Illustrative example with made-up data. The test catches super paid at an outdated 11.5% rate.</p>
      </div>
    </section>
  );
}
