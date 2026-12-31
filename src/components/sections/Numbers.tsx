import { Story, StoryHead } from '@/components/sections/Story';
import { CountUp } from '@/components/ui/CountUp';
import { stats } from '@/lib/stats';

import styles from './Numbers.module.css';

export function Numbers() {
  return (
    <Story>
      <StoryHead title="In numbers." />
      <dl className={styles.numbers} data-reveal="stagger">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </Story>
  );
}
