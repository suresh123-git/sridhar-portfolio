import { useEffect, useRef } from 'react';

const PAUSE = 4000;

/**
 * Moves a swipeable row on by one card at a time while it is on screen, then back to the start.
 * Stops for good once the visitor touches the row or follows a link to one of its cards.
 * Does nothing where the cards already fit, as on desktop.
 */
export function useAutoScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const row = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;

    const next = () => {
      const end = row.scrollWidth - row.clientWidth;
      if (end < 2) return;
      const edge = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft);
      const offsets = [...row.children].map((card) => card.getBoundingClientRect().left - edge);
      const step = offsets.find((offset) => offset > 8);
      const atEnd = row.scrollLeft >= end - 8 || step === undefined;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: 'smooth' });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (entry.isIntersecting) timer = window.setInterval(next, PAUSE);
      },
      { threshold: 0.6 },
    );

    const stop = () => {
      clearInterval(timer);
      observer.disconnect();
    };
    const stopIfLinked = () => {
      if (row.querySelector(':target')) stop();
    };
    const touches = ['pointerdown', 'touchstart', 'wheel', 'focusin'];

    observer.observe(row);
    stopIfLinked();
    touches.forEach((type) => row.addEventListener(type, stop, { passive: true }));
    window.addEventListener('hashchange', stopIfLinked);
    return () => {
      stop();
      touches.forEach((type) => row.removeEventListener(type, stop));
      window.removeEventListener('hashchange', stopIfLinked);
    };
  }, []);

  return ref;
}
