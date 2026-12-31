import { Children, type ReactNode } from 'react';

import { cn } from '@/lib/cn';

import styles from './ScreenStack.module.css';

interface ScreenStackProps {
  active: number;
  children: ReactNode;
  className?: string;
}

export function ScreenStack({ active, children, className }: ScreenStackProps) {
  return (
    <div className={cn(styles.stack, className)} data-part="stack">
      {Children.map(children, (child, index) => (
        <div
          className={cn(
            styles.screen,
            index === active && styles.current,
            index < active && styles.past,
          )}
          aria-hidden={index !== active}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
