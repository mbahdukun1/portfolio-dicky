import { useRef, useState } from 'react';

import { Laptop } from '@/components/ui/Device';
import { wmsSteps } from '@/data/home';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { cn } from '@/lib/cn';

import styles from './WmsSteps.module.css';

export function WmsSteps() {
  const steps = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useScrollFrame(() => {
    if (!steps.current) return;

    const focus = window.innerHeight * (window.innerWidth > 860 ? 0.5 : 0.72);
    const distances = Array.from(steps.current.children, (step) => {
      const { top, bottom } = step.getBoundingClientRect();
      return Math.abs((top + bottom) / 2 - focus);
    });
    setActive(distances.indexOf(Math.min(...distances)));
  });

  return (
    <div className={styles.follow}>
      <div className={styles.pin}>
        <Laptop className={styles.laptop}>
          <div className={styles.screen}>
            {wmsSteps.map((step, index) => (
              <img
                key={step.title}
                className={cn(index === active && styles.shown)}
                src={step.src}
                alt={`${step.title} screen in WMS`}
                aria-hidden={index !== active}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </Laptop>
      </div>

      <div ref={steps} className={styles.steps}>
        {wmsSteps.map((step, index) => (
          <div key={step.title} className={cn(styles.step, index === active && styles.current)}>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
