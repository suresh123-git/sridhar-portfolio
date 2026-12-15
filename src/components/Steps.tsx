import type { CSSProperties } from 'react';

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <>
      <p className="swipe">Swipe through all {steps.length} steps →</p>
      <ol className="steps" style={{ '--count': steps.length } as CSSProperties}>
        {steps.map(({ title, text }, i) => (
          <li key={title} style={{ '--n': i } as CSSProperties}>
            <b>{title}</b> {text}
          </li>
        ))}
      </ol>
    </>
  );
}
