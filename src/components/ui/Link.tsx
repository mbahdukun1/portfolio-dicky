import type { CSSProperties, MouseEvent, ReactNode } from 'react';

import { toHref } from '@/context/router-context';
import { useRouter } from '@/hooks/useRouter';

interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  ariaLabel?: string;
  ariaCurrent?: 'page' | 'true';
  /** Marks the link so a parent can measure it, e.g. the sliding nav pill. */
  dataActive?: 'true';
}

/**
 * Anchor that routes in place. Keeps a real href so the link is copyable,
 * middle-clickable, and crawlable; only plain left clicks are intercepted.
 */
export function Link({
  to,
  children,
  className,
  style,
  onClick,
  ariaLabel,
  ariaCurrent,
  dataActive,
}: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a
      href={toHref(to)}
      className={className}
      style={style}
      onClick={handleClick}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      data-active={dataActive}
    >
      {children}
    </a>
  );
}
