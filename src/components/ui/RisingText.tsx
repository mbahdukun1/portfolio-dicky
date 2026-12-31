import { Fragment } from 'react';

import { cssVars } from '@/lib/style';

import styles from './RisingText.module.css';

interface RisingTextProps {
  as?: 'h1' | 'h2';
  text: string | string[];
  className?: string;
  id?: string;
}

export function RisingText({ as: Heading = 'h2', text, className, id }: RisingTextProps) {
  const lines = Array.isArray(text) ? text : [text];
  const words = lines.flatMap((line, lineIndex) =>
    line.split(' ').map((word, wordIndex) => ({
      word,
      startsLine: lineIndex > 0 && wordIndex === 0,
    })),
  );

  return (
    <Heading id={id} className={className} data-reveal="words">
      {words.map(({ word, startsLine }, index) => (
        <Fragment key={`${index}-${word}`}>
          {startsLine ? <br /> : null}
          <span className={styles.word} style={cssVars({ '--word': index })}>
            <span>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Heading>
  );
}
