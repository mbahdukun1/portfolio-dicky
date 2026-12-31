import { useState } from 'react';

import { ProjectCard } from '@/components/sections/ProjectCard';
import { Story, StoryHead } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { PillGroup } from '@/components/ui/PillGroup';
import { orderedWork } from '@/data/work';
import type { ProjectKind } from '@/types/portfolio';

import styles from './ProjectGrid.module.css';

const FIRST_VIEW = 9;

const FILTERS: { value: ProjectKind | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'integration', label: 'Integration' },
  { value: 'desktop', label: 'Desktop' },
  { value: 'freelance', label: 'Freelance' },
];

export function ProjectGrid() {
  const [filter, setFilter] = useState<ProjectKind | 'all'>('all');
  const [expanded, setExpanded] = useState(false);

  const isShortened = filter === 'all' && !expanded;
  const matching = orderedWork.filter((item) => filter === 'all' || item.kinds?.includes(filter));
  const shown = isShortened ? matching.slice(0, FIRST_VIEW) : matching;

  return (
    <Story id="projects">
      <StoryHead title={`All ${orderedWork.length} projects.`} />

      <PillGroup
        label="Filter projects"
        className={styles.filters}
        options={FILTERS}
        value={filter}
        onChange={setFilter}
      />

      <div key={filter} className={styles.grid}>
        {shown.map((item, index) => (
          <ProjectCard key={item.id} item={item} delay={(index % 3) * 90} />
        ))}
      </div>

      {isShortened ? (
        <div className={styles.more}>
          <Button variant="secondary" onClick={() => setExpanded(true)}>
            Show all {orderedWork.length}
          </Button>
        </div>
      ) : null}
    </Story>
  );
}
