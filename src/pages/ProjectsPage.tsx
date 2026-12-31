import { useRef, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { PageIntro } from '@/components/layout/PageIntro';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { Button } from '@/components/ui/Button';
import { PillGroup } from '@/components/ui/PillGroup';
import { orderedWork, workTags } from '@/data/work';
import { swapCards } from '@/lib/transitions';

import styles from './ProjectsPage.module.css';

const ALL = 'All';

const FILTERS = [ALL, ...workTags].map((tag) => ({ value: tag, label: tag }));

export function ProjectsPage() {
  const grid = useRef<HTMLDivElement>(null);
  const [tag, setTag] = useState(ALL);

  const shown = tag === ALL ? orderedWork : orderedWork.filter((item) => item.stack.includes(tag));

  return (
    <>
      <PageIntro
        title={`All ${orderedWork.length} projects.`}
        lede="From enterprise platforms to things I built for myself. Pick a technology, or open any of them."
      />

      <section className={styles.body} aria-label="All projects">
        <Container>
          <PillGroup
            label="Filter by technology"
            options={FILTERS}
            value={tag}
            onChange={(value) => swapCards(grid.current, () => setTag(value))}
          />

          <p className={styles.count} aria-live="polite">
            {shown.length} {shown.length === 1 ? 'project' : 'projects'}
            {tag === ALL ? '' : ` using ${tag}`}
          </p>

          <div ref={grid} className={styles.grid}>
            {shown.map((item, index) => (
              <ProjectCard key={item.id} item={item} delay={(index % 3) * 90} />
            ))}
          </div>

          <div className={styles.outro}>
            <Button to="/#contact">Get in touch</Button>
            <Button to="/experience" variant="link">
              Read the journey
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
