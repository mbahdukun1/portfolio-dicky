import { useRef, useState, type ReactNode } from 'react';

import { useInterval } from '@/hooks/useInterval';
import { useVisible } from '@/hooks/useVisible';
import type { SequenceStep } from '@/data/home';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/motion';

import styles from './StepSequence.module.css';

const PAUSE_AFTER_CLICK = 9000;

interface StepSequenceProps {
  steps: SequenceStep[];
  layout: 'list' | 'phone' | 'laptop';
  interval?: number;
  className?: string;
  children: (active: number) => ReactNode;
}

export function StepSequence({
  steps,
  layout,
  interval = 3200,
  className,
  children,
}: StepSequenceProps) {
  const root = useRef<HTMLDivElement>(null);
  const heldUntil = useRef(0);
  const [active, setActive] = useState(0);
  const visible = useVisible(root, 0.25);

  useInterval(
    () => {
      if (Date.now() > heldUntil.current) setActive((index) => (index + 1) % steps.length);
    },
    interval,
    visible && !prefersReducedMotion(),
  );

  return (
    <div ref={root} className={cn(styles.sequence, styles[layout], className)} data-exit="stage">
      <ol>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={cn(index === active && styles.active, index < active && styles.done)}
          >
            <button
              type="button"
              aria-current={index === active ? 'step' : undefined}
              onClick={() => {
                heldUntil.current = Date.now() + PAUSE_AFTER_CLICK;
                setActive(index);
              }}
            >
              <small>{index + 1}</small>
              <span>
                {step.title}
                {step.detail ? <em>{step.detail}</em> : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
      {children(active)}
    </div>
  );
}
