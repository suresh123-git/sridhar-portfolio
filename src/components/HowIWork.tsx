import { approach, stack } from '../content/profile';

const groups = [
  { name: 'Core tools', cards: stack },
  { name: 'QA approach', cards: approach },
];

export function HowIWork() {
  return (
    <section className="sec band" id="how" aria-labelledby="how-title">
      <div className="w">
        <h2 id="how-title">How I work</h2>
        {groups.map(({ name, cards }) => (
          <div key={name} className="group">
            <h3 className="lead-h">{name}</h3>
            <ul className="tiles">
              {cards.map(({ title, text }) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
