import { useEffect, useState, type RefObject } from 'react';

export function useVisible(target: RefObject<Element | null>, threshold = 0.35): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = target.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].isIntersecting),
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, threshold]);

  return visible;
}
