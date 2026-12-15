import type { CSSProperties } from 'react';
import { useAutoScroll } from '../hooks/useAutoScroll';

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  const row = useAutoScroll<HTMLOListElement>();
  return (
    <>
      <p className="swipe">Swipe through all {steps.length} steps →</p>
      <ol className="steps" ref={row} style={{ '--count': steps.length } as CSSProperties}>
        {steps.map(({ title, text }, i) => (
          <li key={title} style={{ '--n': i } as CSSProperties}>
            <b>{title}</b> {text}
          </li>
        ))}
      </ol>
    </>
  );
}
