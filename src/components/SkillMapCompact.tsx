import { useEffect, useState, type CSSProperties } from 'react';
import { skillAreas } from '../content/skills';

// Phone version of the skills graph: numbered dots, with the chosen area's skills in a card below.
const WIDTH = 388;
const HEIGHT = 214;
const CX = 194;
const CY = 204;
const sector = Math.PI / skillAreas.length;
const at = (angle: number, r: number) => ({
  x: Math.round((CX + r * Math.cos(angle)) * 10) / 10,
  y: Math.round((CY - r * Math.sin(angle)) * 10) / 10,
});

const nodes = skillAreas.map((area, i) => {
  const angle = Math.PI - sector * (i + 0.5);
  const count = area.skills.length;
  const step = Math.min((sector * 0.8) / Math.max(count - 1, 1), 0.1);
  return {
    ...area,
    hub: at(angle, 132),
    leaves: area.skills.map((_, j) => at(angle + ((count - 1) / 2 - j) * step, j % 2 ? 174 : 160)),
  };
});

export function SkillMapCompact() {
  const [active, setActive] = useState(0);
  const [touring, setTouring] = useState(true);
  const current = nodes[active];

  useEffect(() => {
    if (!touring || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % nodes.length), 3800);
    return () => clearInterval(timer);
  }, [touring]);

  return (
    <div className="mo">
      <div className="mo-stage">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
          {[0.42, 0.7, 1].map((f) => {
            const r = 184 * f;
            return <path key={f} className="mo-ring" d={`M${CX - r} ${CY} A${r} ${r} 0 0 1 ${CX + r} ${CY}`} />;
          })}
          {nodes.map(({ name, color, hub, leaves }, i) => (
            <g key={name} className={`mo-g${i === active ? ' on' : ''}`} stroke={color}>
              <line className="mo-ln" x1={CX} y1={CY} x2={hub.x} y2={hub.y} />
              {leaves.map(({ x, y }) => (
                <g key={x}>
                  <line className="mo-ln" x1={hub.x} y1={hub.y} x2={x} y2={y} />
                  <path className="mo-dot" d={`M${x} ${y}h.01`} />
                </g>
              ))}
            </g>
          ))}
          <path className="mo-c0" d={`M${CX} ${CY}h.01`} />
        </svg>
        {nodes.map(({ name, color, hub }, i) => (
          <button
            key={name}
            type="button"
            className={`mo-h${i === active ? ' on' : ''}`}
            aria-label={name}
            aria-pressed={i === active}
            style={{ left: `${(hub.x / WIDTH) * 100}%`, top: `${(hub.y / HEIGHT) * 100}%`, '--c': color } as CSSProperties}
            onClick={() => {
              setTouring(false);
              setActive(i);
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="mo-card" aria-live={touring ? 'off' : 'polite'} style={{ '--c': current.color } as CSSProperties}>
        <div className="mo-t">
          <b>{current.name}</b>
          <small>
            {active + 1} / {nodes.length}
          </small>
        </div>
        <div className="mo-c">
          {current.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <p className="mo-hint">Tap a numbered dot to explore each area</p>
    </div>
  );
}
