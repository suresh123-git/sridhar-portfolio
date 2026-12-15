import { useRef, type CSSProperties, type PointerEvent } from 'react';

const stages = [
  { name: 'Requirement', color: '#4d86f0' },
  { name: 'Test', color: '#ececec' },
  { name: 'Bug', color: '#ff5a2a' },
  { name: 'Retest', color: '#ff9b6b' },
  { name: 'Regression', color: '#b4b8c2' },
  { name: 'Release ✓', color: '#2fbf71' },
];

export function LifecycleCard() {
  const card = useRef<HTMLDivElement>(null);

  const tilt = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = card.current!.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.current!.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  };
  const rest = () => {
    card.current!.style.transform = '';
  };

  return (
    <div className="t big" ref={card} onPointerMove={tilt} onPointerLeave={rest}>
      <div className="top">
        <b>End to end</b>
        <span className="k">from requirement to release</span>
      </div>
      <div className="lp" aria-hidden="true">
        <div className="ln" />
        {stages.map(({ name, color }, i) => (
          <span
            key={name}
            className={['st', i % 2 ? 'up' : 'dn', i === 0 && 'start', i === stages.length - 1 && 'end'].filter(Boolean).join(' ')}
            style={{ '--x': `${i * 20}%`, '--c': color } as CSSProperties}
          >
            <b>{name}</b>
          </span>
        ))}
        <i className="dt" />
      </div>
      <p className="cyc">
        Test planning, execution, defect tracking and regression across the STLC and SDLC.
      </p>
    </div>
  );
}
