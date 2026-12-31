import { useRef, useState } from 'react';

import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { useInterval } from '@/hooks/useInterval';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/motion';
import { cssVars } from '@/lib/style';

import styles from './TennisCamStory.module.css';

const FRAMES = 13;
const SWING_TICKS = 9;
const KEEP_TICKS = 34;
const AUTO_SWING_AFTER = 42;
const FIRST_KEPT = 3;
const LAST_KEPT = 11;

interface Ball {
  id: number;
  x: number;
  y: number;
}

interface Camera {
  frames: Ball[];
  tick: number;
  swing: number;
  keepFor: number;
  movement: number;
}

const idleCamera: Camera = {
  frames: Array.from({ length: FRAMES }, (_, id) => ({ id, x: 0.04, y: 0.7 })),
  tick: 0,
  swing: -1,
  keepFor: 0,
  movement: 0.05,
};

function advance(camera: Camera, auto: boolean): Camera {
  if (camera.keepFor > 0) return { ...camera, keepFor: camera.keepFor - 1 };

  const tick = camera.tick + 1;
  const isSwinging = camera.swing >= 0;
  const progress = camera.swing / SWING_TICKS;

  const ball = isSwinging
    ? {
        x: 0.04 + 0.92 * progress,
        y: 0.7 - 0.66 * Math.sin(progress * Math.PI) * (1 - 0.25 * progress),
      }
    : {
        x: 0.04 + 0.02 * Math.sin(tick / 3),
        y: 0.7 - 0.06 * Math.abs(Math.sin(tick / 4)),
      };

  const lastId = camera.frames[camera.frames.length - 1].id;
  const frames = [...camera.frames.slice(1), { id: lastId + 1, ...ball }];

  if (!isSwinging) {
    const swing = auto && tick > AUTO_SWING_AFTER ? 0 : -1;
    return { frames, tick, swing, keepFor: 0, movement: 0.05 + 0.04 * Math.random() };
  }

  if (camera.swing === SWING_TICKS) {
    return { frames, tick: 0, swing: -1, keepFor: KEEP_TICKS, movement: 0.08 };
  }

  const movement = camera.swing < 2 ? 0.4 : 0.95 - 0.06 * camera.swing;
  return { frames, tick, swing: camera.swing + 1, keepFor: 0, movement };
}

function statusOf(camera: Camera): string {
  if (camera.keepFor > 0) return 'Swing kept';
  return camera.swing >= 0 ? 'Movement' : 'Watching';
}

export function TennisCamStory() {
  const reel = useRef<HTMLDivElement>(null);
  const [calm] = useState(prefersReducedMotion);
  const [camera, setCamera] = useState(idleCamera);
  const visible = useVisible(reel, 0.4);

  const isKept = camera.keepFor > 0;
  const isBusy = isKept || camera.swing >= 0;

  useInterval(
    () => setCamera((current) => advance(current, !calm)),
    95,
    visible && (!calm || isBusy),
  );

  const swing = () =>
    setCamera((current) =>
      current.swing >= 0 || current.keepFor > 0 ? current : { ...current, swing: 0 },
    );

  return (
    <Story className={styles.court}>
      <StoryHead
        eyebrow="TennisCam"
        title={['The photo from', 'before you pressed.']}
        lead="The phone watches for a burst of movement and always holds the last few frames. When the swing comes, it keeps the half second before and the half second after."
      />

      <div className={styles.camera} data-reveal="" data-exit="stage">
        <div ref={reel} className={cn(styles.reel, isKept && styles.frozen)} aria-hidden="true">
          {camera.frames.map((frame, index) => (
            <div
              key={index}
              className={cn(
                styles.frame,
                isKept && index >= FIRST_KEPT && index <= LAST_KEPT && styles.kept,
              )}
              style={cssVars({ '--x': frame.x, '--y': frame.y })}
            />
          ))}
        </div>

        <div className={styles.meter}>
          <span data-testid="camera-status">{statusOf(camera)}</span>
          <i aria-hidden="true">
            <b style={{ transform: `scaleX(${camera.movement})` }} />
          </i>
          <Button onClick={swing}>Swing</Button>
        </div>
      </div>

      <StoryMore id="tennis-cam" label="Read about the prototype" />
    </Story>
  );
}
