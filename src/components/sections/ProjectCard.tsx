import { useRef } from 'react';

import { ProjectScene } from '@/components/scenes/ProjectScene';
import { Link } from '@/components/ui/Link';
import { formatYears } from '@/lib/date';
import { revealDelay } from '@/lib/style';
import { SCENE_TRANSITION } from '@/lib/transitions';
import type { WorkItem } from '@/types/portfolio';

import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  item: WorkItem;
  delay?: number;
}

export function ProjectCard({ item, delay = 0 }: ProjectCardProps) {
  const media = useRef<HTMLDivElement>(null);

  return (
    <article className={styles.card} data-card={item.id} data-reveal="" style={revealDelay(delay)}>
      <Link
        to={`/projects/${item.id}`}
        onClick={() => {
          if (media.current) media.current.style.viewTransitionName = SCENE_TRANSITION;
        }}
      >
        <div ref={media} className={styles.media}>
          <ProjectScene id={item.id} className={styles.scene} />
        </div>
        <h3>{item.title}</h3>
        <p className={styles.context}>
          {item.context}, {formatYears(item.period)}
        </p>
        <p className={styles.tagline}>{item.tagline ?? item.description}</p>
      </Link>
    </article>
  );
}
