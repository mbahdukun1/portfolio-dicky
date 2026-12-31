import { useEffect, useRef, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { ProjectScene } from '@/components/scenes/ProjectScene';
import { scenes } from '@/components/scenes/scenes';
import { StoryHead } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { Laptop, Phone } from '@/components/ui/Device';
import { MediaControls, type Playback } from '@/components/ui/MediaControls';
import { featuredCards, type FeaturedCard } from '@/data/home';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/motion';

import styles from './SelectedWork.module.css';

function CardMedia({ card }: { card: FeaturedCard }) {
  if (!card.laptop && !card.phones) {
    return <ProjectScene id={card.id} whole className={styles.scene} />;
  }

  return (
    <>
      {card.laptop ? (
        <Laptop
          className={cn(styles.laptop, card.phones && styles.deskOnly)}
          src={card.laptop.src}
          alt={card.laptop.alt}
          ratio={card.laptop.ratio}
        />
      ) : null}

      {card.phones ? (
        <div className={cn(styles.pair, card.laptop && styles.phoneOnly)}>
          {card.phones.map((phone) => (
            <Phone key={phone.src} src={phone.src} alt={phone.alt} />
          ))}
        </div>
      ) : null}
    </>
  );
}

const SLIDE_SECONDS = 5;
const SETTLE_MS = 140;

const LABELS = featuredCards.map((card) => `Show ${card.text.split('.')[0]}`);

export function SelectedWork() {
  const track = useRef<HTMLDivElement>(null);
  const target = useRef<number | null>(null);
  const settling = useRef(0);
  const [current, setCurrent] = useState(0);
  const [playback, setPlayback] = useState<Playback>(() =>
    prefersReducedMotion() ? 'paused' : 'playing',
  );
  const [pausedOn, setPausedOn] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const visible = useVisible(track);

  useEffect(() => () => window.clearTimeout(settling.current), []);

  const offsetOf = (index: number) => {
    const cards = track.current?.children;
    if (!cards) return 0;
    return (cards[index] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  };

  const waitUntilSettled = () => {
    window.clearTimeout(settling.current);
    settling.current = window.setTimeout(() => {
      target.current = null;
    }, SETTLE_MS);
  };

  const goTo = (index: number) => {
    target.current = index;
    waitUntilSettled();
    setCurrent(index);
    setPausedOn(null);
    track.current?.scrollTo({
      left: offsetOf(index),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleScroll = () => {
    const node = track.current;
    if (!node) return;

    if (target.current !== null) {
      waitUntilSettled();
      return;
    }

    const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 4;
    const distances = featuredCards.map((_, index) => Math.abs(offsetOf(index) - node.scrollLeft));
    const nearest = atEnd ? featuredCards.length - 1 : distances.indexOf(Math.min(...distances));
    if (nearest === current) return;

    setCurrent(nearest);
    setPausedOn(null);
    if (playback === 'ended') setPlayback('paused');
  };

  const handleElapsed = () => {
    if (current < featuredCards.length - 1) goTo(current + 1);
    else setPlayback('ended');
  };

  const select = (index: number) => {
    if (index === current) return;
    if (playback === 'ended') setPlayback('playing');
    goTo(index);
  };

  const toggle = () => {
    if (playback === 'playing') {
      setPlayback('paused');
      setPausedOn(current);
      return;
    }
    if (playback === 'ended') goTo(0);
    setPlayback('playing');
    setPausedOn(null);
  };

  return (
    <section id="work" className={styles.section}>
      <Container>
        <StoryHead title="Selected work." />
      </Container>

      <div
        ref={track}
        className={styles.track}
        data-exit="stage"
        tabIndex={0}
        role="region"
        aria-label="Selected projects"
        onScroll={handleScroll}
        onPointerDown={() => setBusy(true)}
        onPointerUp={() => setBusy(false)}
        onPointerCancel={() => setBusy(false)}
        onPointerLeave={() => setBusy(false)}
        onFocus={(event) => setBusy(event.target.matches(':focus-visible'))}
        onBlur={() => setBusy(false)}
      >
        {featuredCards.map((card, index) => {
          const isScene = !card.laptop && !card.phones;
          return (
            <article
              key={card.id}
              className={cn(styles.card, index === current && styles.current)}
              style={isScene ? { backgroundColor: scenes[card.id].background } : undefined}
            >
              <div className={styles.copy}>
                <p>{card.text}</p>
                <Button to={`/projects/${card.id}`} variant="link">
                  Case study
                </Button>
              </div>
              <div className={styles.media}>
                <CardMedia card={card} />
              </div>
            </article>
          );
        })}
      </div>

      <MediaControls
        labels={LABELS}
        current={current}
        playback={playback}
        held={busy || !visible}
        frozen={pausedOn === current}
        shown={visible}
        seconds={SLIDE_SECONDS}
        onSelect={select}
        onToggle={toggle}
        onElapsed={handleElapsed}
      />
    </section>
  );
}
