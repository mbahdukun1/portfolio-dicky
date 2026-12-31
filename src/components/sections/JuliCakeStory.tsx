import { useState } from 'react';

import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { cakes } from '@/data/home';
import { rupiah } from '@/lib/format';

import styles from './JuliCakeStory.module.css';

const READY_LABEL = ['today', 'tomorrow', 'in 2 days'];

function writeMessage(selected: number[]): string {
  const order = cakes.filter((_, index) => selected.includes(index));
  if (order.length === 0) return 'Pick a cake and the message writes itself.';

  const notice = Math.max(...order.map((cake) => cake.noticeDays));
  const slowest = order.find((cake) => cake.noticeDays === notice);
  const total = order.reduce((sum, cake) => sum + cake.price, 0);
  const lines = order.map(
    (cake, index) => `${index + 1}. ${cake.name}, ${cake.size}\n    ${rupiah(cake.price)}`,
  );
  const reason = order.length > 1 && notice > 0 ? ` (${slowest?.name})` : '';

  return [
    'Hello Juli Cake, I would like to order:',
    '',
    ...lines,
    '',
    `Total: ${rupiah(total)}`,
    `Earliest: ${READY_LABEL[notice]}${reason}`,
  ].join('\n');
}

export function JuliCakeStory() {
  const [selected, setSelected] = useState([0]);
  const message = writeMessage(selected);

  const toggle = (index: number) =>
    setSelected((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );

  return (
    <Story className={styles.cream}>
      <StoryHead
        eyebrow="Juli Cake"
        title={['Baked to order.', 'Ordered in one tap.']}
        lead="Every cake needs its own notice. The cart works out the earliest day the kitchen can make the whole order, then writes the message."
      />

      <div className={styles.shop} data-reveal="" data-exit="stage">
        <div className={styles.cakes}>
          {cakes.map((cake, index) => {
            const inCart = selected.includes(index);
            return (
              <button
                key={cake.name}
                type="button"
                className={styles.cake}
                aria-pressed={inCart}
                onClick={() => toggle(index)}
              >
                <img src={cake.image} alt="" loading="lazy" decoding="async" />
                <span>
                  <b>{cake.name}</b>
                  {rupiah(cake.price)}
                  <br />
                  {cake.notice}
                </span>
                <i aria-hidden="true">{inCart ? '\u2212' : '+'}</i>
              </button>
            );
          })}
        </div>

        <div className={styles.chat}>
          <p className={styles.chatHead}>
            <b>Juli Cake</b>
            <span>WhatsApp</span>
          </p>
          <div aria-live="polite" className={styles.thread}>
            <p key={message} className={styles.bubble} data-testid="cake-message">
              {message}
            </p>
          </div>
        </div>
      </div>

      <StoryMore id="juli-cake" />
    </Story>
  );
}
