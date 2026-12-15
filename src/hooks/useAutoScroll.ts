import { useEffect, useRef } from 'react';

const PAUSE = 2000;
const PAUSE_AFTER_TOUCH = 4000;

/**
 * Moves a swipeable row on by one card at a time while it is on screen, then back to the start.
 * Waits while the visitor is touching the row and carries on once they leave it alone, because
 * scrolling down a phone page also touches the cards. Stays put while a linked card is in the row.
 * Does nothing where the cards already fit, as on desktop.
 */
export function useAutoScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const row = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    let visible = false;

    const next = () => {
      const end = row.scrollWidth - row.clientWidth;
      if (end < 2 || row.querySelector(':target, :focus-visible')) return;
      const edge = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft);
      const offsets = [...row.children].map((card) => card.getBoundingClientRect().left - edge);
      const step = offsets.find((offset) => offset > 8);
      const atEnd = row.scrollLeft >= end - 8 || step === undefined;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: 'smooth' });
    };

    const hold = () => clearTimeout(timer);
    const start = (delay: number) => {
      hold();
      if (!visible) return;
      timer = window.setTimeout(() => {
        next();
        start(PAUSE);
      }, delay);
    };
    const resume = () => start(PAUSE_AFTER_TOUCH);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        start(PAUSE);
      },
      { threshold: 0.6 },
    );
    observer.observe(row);

    const events: [string, () => void][] = [
      ['touchstart', hold],
      ['touchend', resume],
      ['touchcancel', resume],
      ['wheel', resume],
    ];
    events.forEach(([type, handler]) => row.addEventListener(type, handler, { passive: true }));
    return () => {
      hold();
      observer.disconnect();
      events.forEach(([type, handler]) => row.removeEventListener(type, handler));
    };
  }, []);

  return ref;
}
