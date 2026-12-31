import { useRef, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Laptop, Phone } from '@/components/ui/Device';
import { RisingText } from '@/components/ui/RisingText';
import { ScreenStack } from '@/components/ui/ScreenStack';
import { heroPhones, heroScreens } from '@/data/home';
import { useInterval } from '@/hooks/useInterval';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';
import { revealDelay } from '@/lib/style';

import styles from './Hero.module.css';

const CLOSED_ANGLE = -34;

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [screen, setScreen] = useState(0);
  const visible = useVisible(stage, 0.1);

  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const opened = clamp(window.scrollY / (window.innerHeight * 0.55));
    stage.current?.style.setProperty('--lid', `${(CLOSED_ANGLE * (1 - opened)).toFixed(2)}deg`);
  });

  useInterval(
    () => setScreen((index) => (index + 1) % heroScreens.length),
    4200,
    visible && !prefersReducedMotion(),
  );

  return (
    <section id="home" className={styles.hero}>
      <RisingText as="h1" text="Any system, built end to end." />
      <p className={styles.intro} data-reveal="" style={revealDelay(380)}>
        I&apos;m Dicky Maulana, a full stack developer in Jakarta. <br />
        Web, mobile, and integrations for any kind of business.
      </p>

      <div className={styles.actions} data-reveal="" style={revealDelay(480)}>
        <Button to="/#work">See the work</Button>
        <Button to="/#contact" variant="link">
          Get in touch
        </Button>
      </div>

      <div className={styles.fan}>
        {heroPhones.map((phone) => (
          <Phone key={phone.src} src={phone.src} alt={phone.alt} />
        ))}
      </div>

      <div ref={stage} className={styles.stage}>
        <div data-exit="stage">
          <div className={styles.glow} aria-hidden="true">
            {heroScreens.map((item, index) => (
              <img
                key={item.src}
                className={cn(index === screen && styles.lit)}
                src={item.src}
                alt=""
                decoding="async"
              />
            ))}
          </div>
          <Laptop ratio={1.7}>
            <ScreenStack active={screen}>
              {heroScreens.map((item) => (
                <img key={item.src} src={item.src} alt={item.alt} />
              ))}
            </ScreenStack>
          </Laptop>
        </div>
      </div>
    </section>
  );
}
