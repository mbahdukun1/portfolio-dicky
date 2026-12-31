import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { revealDelay } from '@/lib/style';

import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className, delay = 0 }: CardProps) {
  return (
    <div className={cn(styles.card, className)} data-reveal="" style={revealDelay(delay)}>
      {children}
    </div>
  );
}
