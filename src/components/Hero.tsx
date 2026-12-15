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
          {keyFacts.map(({ value, label }) => (
            <div key={value}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <SkillMap />
      <SkillMapCompact />
    </div>
  );
}
