import { useEffect, useLayoutEffect, useRef } from 'react';

export function useInterval(onTick: () => void, delay: number, active = true): void {
  const latest = useRef(onTick);

  useLayoutEffect(() => {
    latest.current = onTick;
  });

  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) latest.current();
    }, delay);
    return () => window.clearInterval(timer);
  }, [delay, active]);
}
