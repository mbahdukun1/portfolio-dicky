import { flushSync } from 'react-dom';

import { prefersReducedMotion } from '@/lib/motion';

export const SCENE_TRANSITION = 'project-scene';

let latest: ViewTransition | null = null;

function cardsIn(grid: HTMLElement): HTMLElement[] {
  return Array.from(grid.querySelectorAll<HTMLElement>('[data-card]'));
}

function nameNearbyCards(grid: HTMLElement): void {
  const margin = window.innerHeight / 2;

  cardsIn(grid).forEach((card) => {
    const { top, bottom } = card.getBoundingClientRect();
    const isNear = bottom > -margin && top < window.innerHeight + margin;
    card.style.viewTransitionName = isNear ? `card-${card.dataset.card}` : '';
  });
}

export function swapCards(grid: HTMLElement | null, update: () => void): void {
  if (!grid || typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
    update();
    return;
  }

  const root = document.documentElement;
  nameNearbyCards(grid);
  root.dataset.transition = 'cards';

  const transition = document.startViewTransition(() => {
    flushSync(update);
    cardsIn(grid).forEach((card) => card.setAttribute('data-visible', 'true'));
    nameNearbyCards(grid);
  });
  latest = transition;

  transition.ready.catch(() => undefined);
  void transition.finished.finally(() => {
    if (latest !== transition) return;
    delete root.dataset.transition;
    cardsIn(grid).forEach((card) => {
      card.style.viewTransitionName = '';
    });
  });
}
