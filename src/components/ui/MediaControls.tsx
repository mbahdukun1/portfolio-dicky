import type { CSSProperties } from 'react';

import { cn } from '@/lib/cn';

import styles from './MediaControls.module.css';

export type Playback = 'playing' | 'paused' | 'ended';

const ACTION: Record<Playback, string> = { playing: 'Pause', paused: 'Play', ended: 'Replay' };

const ICONS: Record<Playback, string> = {
  playing: 'M5.2 3h2.6v14H5.2zM12.2 3h2.6v14h-2.6z',
  paused: 'M5.5 3.2v13.6L16.6 10z',
  ended: 'M10 4.2V1.4L5.6 4.9 10 8.4V5.8a4.9 4.9 0 1 1-4.9 4.9H3.5A6.5 6.5 0 1 0 10 4.2z',
};

interface MediaControlsProps {
  labels: string[];
  current: number;
  playback: Playback;
  held: boolean;
  frozen: boolean;
  shown: boolean;
  seconds: number;
  onSelect: (index: number) => void;
  onToggle: () => void;
  onElapsed: () => void;
}

export function MediaControls({
  labels,
  current,
  playback,
  held,
  frozen,
  shown,
  seconds,
  onSelect,
  onToggle,
  onElapsed,
}: MediaControlsProps) {
  const isTiming = playback === 'playing' || frozen;
  const duration: CSSProperties = { animationDuration: `${seconds}s` };

  return (
    <div className={cn(styles.controls, shown && styles.shown)}>
      <div className={styles.dots}>
        {labels.map((label, index) => {
          const isCurrent = index === current;
          return (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={isCurrent}
              onClick={() => onSelect(index)}
            >
              <span className={styles.bar}>
                <span
                  className={cn(
                    styles.fill,
                    isCurrent && isTiming && styles.timing,
                    (held || frozen) && styles.held,
                  )}
                  style={duration}
                  onAnimationEnd={onElapsed}
                />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={styles.play}
        aria-label={ACTION[playback]}
        onClick={onToggle}
      >
        {(Object.keys(ICONS) as Playback[]).map((state) => (
          <svg
            key={state}
            className={cn(state === playback && styles.icon)}
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d={ICONS[state]} />
          </svg>
        ))}
      </button>
    </div>
  );
}
