import { useRef } from 'react';

import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { cssVars } from '@/lib/style';

import styles from './ProjectScene.module.css';
import { scenes } from './scenes';

interface ProjectSceneProps {
  id: string;
  whole?: boolean;
  className?: string;
}

export function ProjectScene({ id, whole = false, className }: ProjectSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref, 0.05);
  const scene = scenes[id];

  if (!scene) return null;

  const { Art, background, fills } = scene;

  return (
    <div
      ref={ref}
      className={cn(styles.scene, visible && styles.live, className)}
      style={cssVars({ '--scene': background })}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio={whole && !fills ? 'xMidYMid meet' : 'xMidYMid slice'}
      >
        <Art />
      </svg>
    </div>
  );
}
