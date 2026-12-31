import { useEffect, useRef, useState } from 'react';

import { observeOnce } from '@/lib/inView';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';

interface CountUpProps {
  value: string;
  seconds?: number;
}

export function CountUp({ value, seconds = 1.6 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const number = value.match(/\d[\d,]*/)?.[0];
    if (!ref.current || !number || prefersReducedMotion()) return;

    const target = Number(number.replaceAll(',', ''));
    let frame = 0;

    const stopObserving = observeOnce(ref.current, () => {
      const startedAt = performance.now();
      const step = (now: number) => {
        const progress = clamp((now - startedAt) / (seconds * 1000));
        const count = Math.round(target * (1 - (1 - progress) ** 4));
        const text = number.includes(',') ? count.toLocaleString('en-US') : String(count);
        setShown(progress < 1 ? value.replace(number, text) : value);
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });

    return () => {
      stopObserving();
      cancelAnimationFrame(frame);
    };
  }, [value, seconds]);

  return <span ref={ref}>{shown}</span>;
}
