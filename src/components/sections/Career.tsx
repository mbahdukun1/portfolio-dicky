import { Story, StoryHead } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { background, earlierRoles, recentRoles, type CareerRow } from '@/data/career';

import styles from './Career.module.css';

function Rows({ rows }: { rows: CareerRow[] }) {
  return (
    <ul className={styles.rows} data-reveal="stagger">
      {rows.map((row) => (
        <li key={row.period}>
          <span>{row.period}</span>
          <b>{row.name}</b>
          <span>{row.detail}</span>
        </li>
      ))}
    </ul>
  );
}

export function Career() {
  return (
    <Story id="experience">
      <StoryHead title="Where I have worked." />

      <div className={styles.roles} data-reveal="stagger">
        {recentRoles.map((role) => (
          <article key={role.company} className={styles.role}>
            <p className={styles.period}>{role.period}</p>
            <h3>{role.company}</h3>
            <p className={styles.title}>{role.role}</p>
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <Rows rows={earlierRoles} />
      <Rows rows={background} />

      <div className={styles.more}>
        <Button to="/experience" variant="link">
          Read the full journey
        </Button>
      </div>
    </Story>
  );
}
