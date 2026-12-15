import { headline, keyFacts } from '../content/profile';
import { SkillMap } from './SkillMap';
import { SkillMapCompact } from './SkillMapCompact';

export function Hero() {
  return (
    <div className="w hero">
      <div className="pitch">
        <div>
          <h1>{headline.title}</h1>
          <p>{headline.text}</p>
        </div>
        <dl className="facts">
          {keyFacts.map(({ value, label, short }) => (
            <div key={value}>
              <dt>
                <span className="full">{label}</span>
                <span className="short">{short[1]}</span>
              </dt>
              <dd>
                <span className="full">{value}</span>
                <span className="short">{short[0]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <SkillMap />
      <SkillMapCompact />
    </div>
  );
}
