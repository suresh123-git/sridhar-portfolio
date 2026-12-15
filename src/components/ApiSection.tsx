import { useState } from 'react';
import { apiExamples } from '../content/apiExamples';
import { apiSteps } from '../content/work';
import { useReveal } from '../hooks/useReveal';
import { CodeLines, type Line } from './CodeLines';
import { Steps } from './Steps';

const views = ['Body', 'Tests', 'Response', 'Run all'] as const;
type View = (typeof views)[number];

const runLines: Line[] = [
  ...apiExamples.flatMap(({ folder, name, url, status, checks }): Line[] => [
    ['cmd', `${folder} / ${name}`],
    ['dim', `  POST ${url}  ${status}`],
    ...checks.map((check): Line => ['ok', `  ✓ ${check}`]),
    ['dim', ''],
  ]),
  ['exp', `${apiExamples.length} requests, ${apiExamples.flatMap((e) => e.checks).length} checks passed, 0 failed`],
];

const tokens = /("[^"\n]*"|'[^'\n]*')|\b(pm|test|expect|to)\b/g;

function Highlighted({ code }: { code: string }) {
  return code.split(tokens).map((part, i) => {
    if (!part) return null;
    if (/^["']/.test(part)) return <span key={i} className="c-s">{part}</span>;
    if (/^(pm|test|expect|to)$/.test(part)) return <span key={i} className="c-k">{part}</span>;
    return part;
  });
}

export function ApiSection() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<View>('Body');
  const { shown, replay } = useReveal(runLines.length, 70);
  const example = apiExamples[selected];

  const open = (next: View) => {
    setView(next);
    if (next === 'Run all') replay();
  };

  return (
    <section className="peek apis" id="apis" aria-labelledby="apis-title">
      <div className="w">
        <h2 id="apis-title">API testing in Postman</h2>
        <p className="lede">
          How I check payroll APIs alongside the UI suite, in five steps.
        </p>
        <Steps steps={apiSteps} />
        <div className="pm win" role="group" aria-label="Example Postman collection">
          <div className="pm-side">
            <div className="cl">Example collection</div>
            {apiExamples.map(({ folder, name }, i) => (
              <div key={name} className="rq">
                {folder !== apiExamples[i - 1]?.folder && <div className="fd">{folder}</div>}
                <button
                  type="button"
                  aria-pressed={i === selected}
                  onClick={() => {
                    setSelected(i);
                    if (view === 'Run all') setView('Body');
                  }}
                >
                  <span className="mt POST">POST</span>
                  {name}
                </button>
              </div>
            ))}
          </div>
          <div className="pm-main">
            <div className="pm-url">
              <span className="mt POST">POST</span>
              <span className="u">
                <i>{'{{baseUrl}}'}</i>
                {example.url}
              </span>
              <button type="button" className="send" onClick={() => open('Response')}>
                Send
              </button>
            </div>
            <div className="hd">
              {views.map((name) => (
                <button key={name} type="button" aria-pressed={view === name} onClick={() => open(name)}>
                  {name}
                </button>
              ))}
            </div>
            <pre tabIndex={0} role="region" aria-label={`${example.name}: ${view}`}>
              {view === 'Body' && <Highlighted code={example.body} />}
              {view === 'Tests' && <Highlighted code={example.tests} />}
              {view === 'Response' && (
                <>
                  <span className={example.status.startsWith('2') ? 'ok' : 'no'}>{example.status}</span>
                  {'\n\n'}
                  <Highlighted code={example.response} />
                </>
              )}
              {view === 'Run all' && <CodeLines lines={runLines} shown={shown} />}
            </pre>
          </div>
        </div>
        <p className="sm">Illustrative example. These are not real Payroo endpoints or data.</p>
      </div>
    </section>
  );
}
