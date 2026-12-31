import { useState } from 'react';

import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';

import styles from './StockSyncStory.module.css';

const OPENING_STOCK = 5;
const FIRST_SALE = 1041;
const VISIBLE_ENTRIES = 3;

const TILLS = [
  { name: 'A', quantity: 3 },
  { name: 'B', quantity: 4 },
];

interface Entry {
  id: number;
  sale: string;
  result: string;
}

interface Till {
  stock: number;
  nextSale: number;
  lastCounted?: string;
  log: Entry[];
}

const openTill: Till = { stock: OPENING_STOCK, nextSale: FIRST_SALE, log: [] };

function record(till: Till, sale: string, result: string): Entry[] {
  return [{ id: till.log.length, sale, result }, ...till.log];
}

export function StockSyncStory() {
  const [till, setTill] = useState(openTill);

  const sell = (name: string, quantity: number) =>
    setTill((current) => {
      const sale = `Sale ${current.nextSale}, till ${name}`;
      const nextSale = current.nextSale + 1;

      if (quantity > current.stock) {
        const result = `Refused, only ${current.stock} left`;
        return { ...current, nextSale, log: record(current, sale, result) };
      }

      const stock = current.stock - quantity;
      const result = `${current.stock} to ${stock}`;
      return { stock, nextSale, lastCounted: sale, log: record(current, sale, result) };
    });

  const sendAgain = () =>
    setTill((current) =>
      current.lastCounted
        ? { ...current, log: record(current, current.lastCounted, 'Already counted') }
        : current,
    );

  return (
    <Story>
      <StoryHead
        eyebrow="Stock Sync"
        title={['Five left.', 'Two tills selling.']}
        lead="Shop tills keep selling while offline and send everything later. The service refuses a sale that would go below zero, and counts a repeated one once."
      />

      <div className={styles.panel} data-reveal="" data-exit="stage">
        <div>
          <p className={styles.stock}>
            <span data-testid="stock">{till.stock}</span>
            <small>in stock</small>
          </p>
          <div className={styles.actions}>
            {TILLS.map(({ name, quantity }) => (
              <Button key={name} onClick={() => sell(name, quantity)}>
                Till {name} sells {quantity}
              </Button>
            ))}
            <Button variant="secondary" onClick={sendAgain} disabled={!till.lastCounted}>
              Send it again
            </Button>
            <Button variant="secondary" onClick={() => setTill(openTill)}>
              Reset
            </Button>
          </div>
        </div>

        <ul className={styles.log} aria-live="polite">
          {till.log.length > 0 ? (
            till.log.slice(0, VISIBLE_ENTRIES).map((entry) => (
              <li key={entry.id}>
                <b>{entry.sale}</b>
                <span>{entry.result}</span>
              </li>
            ))
          ) : (
            <li>No sales yet</li>
          )}
        </ul>
      </div>

      <StoryMore id="stock-sync" />
    </Story>
  );
}
