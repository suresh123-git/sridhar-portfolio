import { useEffect, useState } from 'react';

/** Reveals `total` lines one at a time. Starts fully shown; `replay` runs it from the first line. */
export function useReveal(total: number, delay: number) {
  const [shown, setShown] = useState(total);

  useEffect(() => {
    if (shown >= total) return;
    const timer = setTimeout(() => setShown(shown + 1), delay);
    return () => clearTimeout(timer);
  }, [shown, total, delay]);

  const replay = () => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setShown(1);
  };
  return { shown, replay };
}
