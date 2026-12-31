import { useRef, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { ProjectScene } from '@/components/scenes/ProjectScene';
import { StoryHead, StoryMore, StoryPoints } from '@/components/sections/Story';
import { Phone } from '@/components/ui/Device';
import { ScreenStack } from '@/components/ui/ScreenStack';
import { penidaScreens } from '@/data/home';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';

import styles from './TanahPenidaStory.module.css';

const SCREEN_STOPS = [0.4, 0.7];

export function TanahPenidaStory() {
  const grow = useRef<HTMLDivElement>(null);
  const [screen, setScreen] = useState(0);

  useScrollFrame(() => {
    const node = grow.current;
    if (!node) return;

    const { top, height } = node.getBoundingClientRect();
    const grown = prefersReducedMotion() ? 1 : clamp(-top / (window.innerHeight * 0.8));
    const travelled = clamp(-top / Math.max(1, height - window.innerHeight));

    node.style.setProperty('--grown', grown.toFixed(3));
    setScreen(SCREEN_STOPS.filter((stop) => travelled >= stop).length);
  });

  return (
    <section>
      <div ref={grow} className={styles.grow}>
        <div className={styles.frame}>
          <picture className={styles.site}>
            <source
              media="(min-aspect-ratio: 185/100)"
              srcSet="/projects/tanah-penida/home-hd.webp"
            />
            <img
              src="/projects/tanah-penida/home.webp"
              alt="Tanah Penida website filling the screen"
              loading="lazy"
              decoding="async"
            />
          </picture>

          <div className={styles.handheld}>
            <Phone>
              <ScreenStack active={screen}>
                {penidaScreens.map((item) => (
                  <img key={item.src} src={item.src} alt={item.alt} loading="lazy" />
                ))}
              </ScreenStack>
            </Phone>
            <p>{penidaScreens[screen].caption}</p>
          </div>
        </div>
      </div>

      <div className={styles.sea}>
        <Container>
          <div className={styles.split}>
            <StoryHead eyebrow="Tanah Penida" title={['A holiday,', 'one message away.']} />
            <p className={styles.lead} data-reveal="">
              Bungalows by a pool, island tours, fast boats from Sanur, tax services, and land. Five
              businesses share one website, and every enquiry opens in WhatsApp with the right
              questions already written.
            </p>
          </div>
        </Container>

        <ProjectScene id="tanah-penida" className={styles.crossing} />

        <Container>
          <StoryPoints
            points={[
              {
                title: 'One question sets every price.',
                text: 'Say how many are coming and all four tour packages update, with separate Indonesian and international rates.',
              },
              {
                title: 'Nothing to break into.',
                text: 'The site is plain files. It has no login, no database, and no form.',
              },
              {
                title: 'The old address still works.',
                text: 'Links to the previous site lead to the new pages, so search results stay useful.',
              },
            ]}
          />
          <StoryMore id="tanah-penida" />
        </Container>
      </div>
    </section>
  );
}
