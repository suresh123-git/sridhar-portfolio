import { useLayoutEffect, useRef, useState } from 'react';
import { skillAreas } from '../content/skills';
import { CENTER, HEIGHT, WIDTH, hubs, rings } from './skillMapLayout';

const ease = (x: number) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3;

function set(el: Element, attributes: Record<string, number>) {
  for (const name in attributes) el.setAttribute(name, attributes[name].toFixed(2));
}

/** Draws the graph `t` seconds into its life: hubs grow out, then skills, then everything drifts slightly. */
function drawFrame(svg: SVGSVGElement, t: number) {
  svg.querySelectorAll('.hub').forEach((group, i) => {
    const hub = hubs[i];
    const grown = ease((t - i * 0.12) / 0.8);
    const hx = CENTER.x + (hub.x - CENTER.x) * grown;
    const hy = CENTER.y + (hub.y - CENTER.y) * grown;
    const [line, dot, label] = group.querySelectorAll(':scope > line, :scope > circle, :scope > text');
    set(line, { x2: hx, y2: hy });
    set(dot, { cx: hx, cy: hy, opacity: grown });
    set(label, { x: hx + hub.label.dx, y: hy + hub.label.dy, opacity: grown });

    group.querySelectorAll('.leaf').forEach((leafGroup, j) => {
      const leaf = hub.leaves[j];
      const out = ease((t - i * 0.12 - 0.5 - j * 0.07) / 0.7);
      const phase = i * 1.7 + j * 2.3;
      const x = hx + (leaf.x - hub.x) * out + Math.sin(t * 0.9 + phase) * 2.4 * out;
      const y = hy + (leaf.y - hub.y) * out + Math.cos(t * 0.7 + phase) * 2.4 * out;
      const [leafLine, leafDot, leafLabel] = leafGroup.children;
      set(leafLine, { x1: hx, y1: hy, x2: x, y2: y });
      set(leafDot, { cx: x, cy: y, opacity: out });
      set(leafLabel, { x: x + leaf.label.dx, y: y + leaf.label.dy, opacity: out });
    });
  });
}

export function SkillMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [run, setRun] = useState(0);

  useLayoutEffect(() => {
    setReady(true);
    const svg = svgRef.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    let frame = 0;
    const loop = (now: number) => {
      if (svg.getBoundingClientRect().bottom > 0) drawFrame(svg, Math.max(0, now - start) / 1000);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  return (
    <div className="map">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        aria-hidden="true"
        className={[ready && 'ready', active !== null && 'dim'].filter(Boolean).join(' ')}
      >
        {rings.map((d) => (
          <path key={d} className="ring" d={d} />
        ))}
        {hubs.map((hub, i) => (
          <g
            key={hub.label.text}
            className={`hub${active === i ? ' on' : ''}`}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
          >
            <line className="ln" x1={CENTER.x} y1={CENTER.y} x2={hub.x} y2={hub.y} stroke={hub.color} />
            {hub.leaves.map(({ x, y, label }) => (
              <g key={label.text} className="leaf">
                <line className="ln" x1={hub.x} y1={hub.y} x2={x} y2={y} stroke={hub.color} />
                <circle r={3} cx={x} cy={y} fill={hub.color} />
                <text x={x + label.dx} y={y + label.dy} textAnchor={label.anchor}>
                  {label.text}
                </text>
              </g>
            ))}
            <circle className="hc" r={5} cx={hub.x} cy={hub.y} fill={hub.color} />
            <text className="hl" x={hub.x + hub.label.dx} y={hub.y + hub.label.dy} textAnchor={hub.label.anchor}>
              {hub.label.text}
            </text>
          </g>
        ))}
      </svg>
      <button type="button" className="rp" onClick={() => setRun(run + 1)}>
        Replay
      </button>
      <dl className="sr">
        {skillAreas.map(({ name, skills }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
