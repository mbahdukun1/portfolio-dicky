import { useEffect, useRef, useState } from 'react';

import { Container } from '@/components/layout/Container';
import { statement, statementColors } from '@/data/home';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { cn } from '@/lib/cn';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';
import { cssVars } from '@/lib/style';

import styles from './Statement.module.css';

const WORDS = statement.split(' ');
const WAVE = 6;

export function Statement() {
  const [still] = useState(prefersReducedMotion);
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  const light = () => {
    const node = section.current;
    if (still || !node || !text.current) return;

    const { top, height } = node.getBoundingClientRect();
    const read = clamp((window.innerHeight * 0.45 - top) / (height - window.innerHeight * 0.75));

    Array.from(text.current.children).forEach((word, index) => {
      const lit = clamp((read * (WORDS.length + WAVE) - index) / WAVE);
      (word as HTMLElement).style.setProperty('--lit', (lit * lit * (3 - 2 * lit)).toFixed(3));
    });
  };

  useScrollFrame(light);

  useEffect(() => {
    const fitWords = () => {
      const node = text.current;
      if (!node) return;

      const words = Array.from(node.children) as HTMLElement[];
      words.forEach((word) => {
        word.style.width = '';
        word.style.setProperty('--lit', '1');
      });

      const fontSize = parseFloat(getComputedStyle(node).fontSize);
      const widths = words.map((word) => word.offsetWidth / fontSize + 0.012);
      words.forEach((word, index) => {
        word.style.width = `${widths[index].toFixed(3)}em`;
      });
      light();
    };

    fitWords();
    void document.fonts.ready.then(fitWords);
    window.addEventListener('resize', fitWords);
    return () => window.removeEventListener('resize', fitWords);
  }, []);

  return (
    <section ref={section} className={cn(styles.section, !still && styles.pinned)}>
      <Container className={styles.frame}>
        <p ref={text} className={styles.text}>
          {WORDS.map((word, index) => {
            const color = statementColors[word];
            return (
              <span
                key={index}
                className={cn(styles.word, color && styles.key)}
                style={color ? cssVars({ '--key': color }) : undefined}
              >
                {word}
              </span>
            );
          }).flatMap((word, index) => (index ? [' ', word] : [word]))}
        </p>
      </Container>
    </section>
  );
}
