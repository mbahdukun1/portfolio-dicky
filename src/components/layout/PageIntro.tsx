import type { ReactNode } from 'react';

import { Container } from '@/components/layout/Container';
import { RisingText } from '@/components/ui/RisingText';
import { revealDelay } from '@/lib/style';

import styles from './PageIntro.module.css';

interface PageIntroProps {
  title: string;
  lede: string;
  meta?: { value: string; label: string }[];
  children?: ReactNode;
}

export function PageIntro({ title, lede, meta, children }: PageIntroProps) {
  return (
    <header className={styles.intro}>
      <Container>
        <RisingText as="h1" text={title} className={styles.title} />
        <p className={styles.lede} data-reveal="" style={revealDelay(260)}>
          {lede}
        </p>
        {children}

        {meta && meta.length > 0 ? (
          <dl className={styles.meta} data-reveal="stagger">
            {meta.map((entry) => (
              <div key={entry.label}>
                <dt>{entry.label}</dt>
                <dd>{entry.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>
    </header>
  );
}
