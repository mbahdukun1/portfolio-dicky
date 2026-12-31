import { useMemo, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { ProjectScene } from '@/components/scenes/ProjectScene';
import { scenes } from '@/components/scenes/scenes';
import { IntegrationMap } from '@/components/sections/IntegrationMap';
import { PhoneShowcase } from '@/components/sections/PhoneShowcase';
import { ShotFrame } from '@/components/sections/ShotFrame';
import { Button } from '@/components/ui/Button';
import { CountUp } from '@/components/ui/CountUp';
import { Lightbox } from '@/components/ui/Lightbox';
import { Link } from '@/components/ui/Link';
import { RisingText } from '@/components/ui/RisingText';
import { findCaseStudy } from '@/data/caseStudies';
import { integrations } from '@/data/integrations';
import { findWork, nameOf, nextWork } from '@/data/work';
import { cn } from '@/lib/cn';
import { formatYears } from '@/lib/date';
import { cssVars, revealDelay } from '@/lib/style';
import { SCENE_TRANSITION } from '@/lib/transitions';
import { NotFoundPage } from '@/pages/NotFoundPage';
import type { CaseChapter, Shot, WorkItem } from '@/types/portfolio';

import styles from './CaseStudyPage.module.css';

interface ChapterProps {
  chapter: CaseChapter;
  shots: Shot[];
  onOpen: (shot: Shot) => void;
}

function Chapter({ chapter, shots, onOpen }: ChapterProps) {
  const paragraphs = chapter.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>);

  if (shots.length === 0) {
    return (
      <section className={cn(styles.chapter, styles.textOnly)} data-reveal="">
        <h2>{chapter.heading}</h2>
        <div>{paragraphs}</div>
      </section>
    );
  }

  const [cover, ...rest] = shots;

  return (
    <section className={styles.chapter} data-reveal="">
      <div className={styles.copy}>
        <h2>{chapter.heading}</h2>
        {paragraphs}
      </div>

      <div className={styles.shots}>
        <ShotFrame
          shot={cover}
          onOpen={() => onOpen(cover)}
          showCaption={false}
          className={cn(cover.shape !== 'wide' && styles.phoneCover)}
        />
        {rest.length > 0 ? (
          <div className={styles.thumbnails}>
            {rest.map((shot) => (
              <ShotFrame
                key={shot.id}
                shot={shot}
                onOpen={() => onOpen(shot)}
                showCaption={false}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function shotsOf(chapter: CaseChapter, gallery: Shot[]): Shot[] {
  return (chapter.shots ?? [])
    .map((id) => gallery.find((shot) => shot.id === id))
    .filter((shot) => shot !== undefined);
}

function ProjectDetail({ item }: { item: WorkItem }) {
  const [openShot, setOpenShot] = useState<number | null>(null);

  const study = findCaseStudy(item.id);
  const integration = integrations[item.id];
  const next = nextWork(item.id);

  const gallery = useMemo(() => study?.gallery ?? [], [study]);
  const phoneShots = useMemo(() => gallery.filter((shot) => shot.shape !== 'wide'), [gallery]);
  const isWideSet = gallery.every((shot) => shot.shape === 'wide');

  const open = (shot: Shot) => setOpenShot(gallery.indexOf(shot));

  const facts = [
    ...(study
      ? [
          { label: 'Role', value: study.role },
          { label: 'Platform', value: study.platform },
        ]
      : []),
    { label: 'Built with', value: item.stack.join(', ') },
  ];

  return (
    <>
      <article className={styles.page}>
        <Container>
          <header>
            <Link to="/projects" className={styles.back}>
              All projects
            </Link>
            <RisingText as="h1" text={nameOf(item)} className={styles.title} />
            <p className={styles.context}>
              {item.context}, {formatYears(item.period)}
            </p>
            <p className={styles.lede} data-reveal="" style={revealDelay(180)}>
              {study?.lede ?? item.description}
            </p>
            {item.href ? (
              <Button href={item.href} external className={styles.live}>
                Visit the live site
              </Button>
            ) : null}
          </header>

          <div
            className={styles.media}
            style={{ viewTransitionName: SCENE_TRANSITION }}
            data-exit="stage"
          >
            <ProjectScene id={item.id} whole className={styles.scene} />
          </div>

          {study?.highlights ? (
            <dl className={styles.highlights} data-reveal="stagger">
              {study.highlights.map((highlight) => (
                <div key={highlight.label}>
                  <dt>{highlight.label}</dt>
                  <dd>
                    <CountUp value={highlight.value} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {study ? (
            <section className={styles.overview} data-reveal="stagger">
              {study.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ) : null}

          {study ? (
            <section className={styles.block} aria-labelledby="flow-heading">
              <RisingText id="flow-heading" text="How it works" />
              <ol
                className={styles.flow}
                tabIndex={0}
                aria-labelledby="flow-heading"
                data-reveal="stagger"
                data-exit="stage"
              >
                {study.flow.map((step, index) => (
                  <li key={step.title}>
                    <small>{index + 1}</small>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {study ? (
            <div>
              {study.chapters.map((chapter) => (
                <Chapter
                  key={chapter.id}
                  chapter={chapter}
                  shots={shotsOf(chapter, gallery)}
                  onOpen={open}
                />
              ))}
            </div>
          ) : null}

          {integration ? (
            <section className={styles.block} aria-labelledby="systems-heading">
              <RisingText id="systems-heading" text="Where the data moves" />
              <p className={styles.blockLede}>
                Every system this app has to agree with, and which way the data flows.
              </p>
              <IntegrationMap map={integration} className={styles.blockBody} />
            </section>
          ) : null}

          <PhoneShowcase shots={phoneShots} onOpen={open} className={styles.block}>
            <div className={styles.phoneHead}>
              <RisingText text="Turn the phone over" />
              <p className={styles.blockLede}>Drag it to spin, or step through the screens.</p>
            </div>
          </PhoneShowcase>

          {item.contributions.length > 0 ? (
            <section className={styles.block}>
              <RisingText text="What I did" />
              <ul className={styles.list} data-reveal="stagger">
                {item.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {study?.outcomes && study.outcomes.length > 0 ? (
            <section className={styles.block}>
              <RisingText text="What changed" />
              <ul className={styles.list} data-reveal="stagger">
                {study.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <dl className={cn(styles.block, styles.facts)} data-reveal="stagger">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          {gallery.length > 0 ? (
            <section className={styles.block} aria-labelledby="gallery-heading">
              <RisingText id="gallery-heading" text="Every screen" />
              <div className={cn(styles.gallery, isWideSet && styles.wideGallery)}>
                {gallery.map((shot, index) => (
                  <div
                    key={shot.id}
                    className={cn(!isWideSet && shot.shape === 'wide' && styles.wideShot)}
                    data-reveal=""
                  >
                    <ShotFrame shot={shot} onOpen={() => setOpenShot(index)} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <Link
            to={`/projects/${next.id}`}
            className={cn(styles.block, styles.next, scenes[next.id]?.darkText && styles.darkText)}
            style={cssVars({ '--next': scenes[next.id]?.background ?? 'var(--surface)' })}
          >
            <small>Next project</small>
            {next.title}
          </Link>
        </Container>
      </article>

      {openShot !== null ? (
        <Lightbox
          shots={gallery}
          index={openShot}
          onClose={() => setOpenShot(null)}
          onNavigate={setOpenShot}
        />
      ) : null}
    </>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const item = findWork(slug);
  return item ? <ProjectDetail item={item} /> : <NotFoundPage />;
}
