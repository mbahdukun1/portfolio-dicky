import type { CSSProperties, ReactNode, Ref } from 'react';

import { cn } from '@/lib/cn';

import styles from './Device.module.css';

interface ScreenProps {
  src?: string;
  alt?: string;
  children?: ReactNode;
  className?: string;
}

interface LaptopProps extends ScreenProps {
  ref?: Ref<HTMLDivElement>;
  ratio?: number;
  eager?: boolean;
}

export function Laptop({ src, alt = '', children, className, ref, ratio, eager }: LaptopProps) {
  const lid: CSSProperties | undefined = ratio ? { aspectRatio: ratio } : undefined;

  return (
    <div ref={ref} className={cn(styles.laptop, className)}>
      <div className={styles.lid} style={lid} data-part="lid">
        {src ? (
          <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        ) : (
          children
        )}
      </div>
      <div className={styles.base} data-part="base" />
    </div>
  );
}

export function Phone({ src, alt = '', children, className }: ScreenProps) {
  return (
    <div className={cn(styles.phone, className)} data-part="phone">
      {src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : children}
    </div>
  );
}
