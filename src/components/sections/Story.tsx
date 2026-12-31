import type { ReactNode } from 'react';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { RisingText } from '@/components/ui/RisingText';
import { cn } from '@/lib/cn';
import { revealDelay } from '@/lib/style';

import styles from './Story.module.css';

interface StoryProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

export function Story({ id, children, className }: StoryProps) {
  return (
    <section id={id} className={cn(styles.story, className)}>
      <Container>{children}</Container>
    </section>
  );
}

interface StoryHeadProps {
  title: string | string[];
  eyebrow?: string;
  lead?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export function StoryHead({ title, eyebrow, lead, align = 'left', children }: StoryHeadProps) {
  return (
    <div className={cn(align === 'center' && styles.center)}>
      {eyebrow ? (
        <p className={styles.eyebrow} data-reveal="">
          {eyebrow}
        </p>
      ) : null}
      <RisingText text={title} className={styles.title} />
      {lead ? (
        <p className={styles.lead} data-reveal="" style={revealDelay(160)}>
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export function StoryPoints({ points }: { points: { title: string; text: string }[] }) {
  return (
    <div className={styles.points} data-reveal="stagger">
      {points.map((point) => (
        <p key={point.title}>
          <b>{point.title}</b> {point.text}
        </p>
      ))}
    </div>
  );
}

interface StoryMoreProps {
  id: string;
  label?: string;
  align?: 'left' | 'center';
}

export function StoryMore({ id, label = 'Read the case study', align = 'left' }: StoryMoreProps) {
  return (
    <div className={cn(styles.more, align === 'center' && styles.moreCenter)}>
      <Button to={`/projects/${id}`} variant="link">
        {label}
      </Button>
    </div>
  );
}
