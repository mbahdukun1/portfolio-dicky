import { useReducer, useRef, useState, type ReactNode } from 'react';

import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { Button } from '@/components/ui/Button';
import { Phone } from '@/components/ui/Device';
import { useInterval } from '@/hooks/useInterval';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/motion';
import {
  initialReceiving,
  isComplete,
  ORDERED,
  queueCounts,
  receivingReducer,
  recordCount,
  SCAN_SIZE,
  type ReceivingAction,
} from '@/lib/receiving';

import styles from './MobileStory.module.css';

const SCRIPT: (ReceivingAction | null)[] = [
  'scan',
  'scan',
  'signal',
  'scan',
  'scan',
  'signal',
  'scan',
  null,
  'reset',
  null,
];

const SCREEN_FOR: Record<ReceivingAction, number> = { scan: 1, signal: 2, reset: 1 };

const MAINTENANCE = [
  { title: 'Sync Data', detail: 'Download latest data from server' },
  { title: 'Fresh Init', detail: 'Clear all data and download again' },
  { title: 'Database Explorer', detail: 'Browse the local tables' },
];

interface AppScreenProps {
  title: string;
  isRoot?: boolean;
  children: ReactNode;
}

function AppScreen({ title, isRoot = false, children }: AppScreenProps) {
  return (
    <Phone>
      <div className={styles.screen}>
        <div className={styles.app}>
          <div className={styles.appBar}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={isRoot ? 'M4 6h16M4 12h16M4 18h16' : 'M20 12H4M11 5l-7 7 7 7'} />
            </svg>
            <b>{title}</b>
            <i className={styles.signal} />
          </div>
          {children}
        </div>
      </div>
    </Phone>
  );
}

export function MobileStory() {
  const rail = useRef<HTMLDivElement>(null);
  const scriptStep = useRef(0);
  const [state, dispatch] = useReducer(receivingReducer, initialReceiving);
  const [autoplay, setAutoplay] = useState(() => !prefersReducedMotion());
  const visible = useVisible(rail, 0.3);

  const { received, online, scans, note } = state;
  const complete = isComplete(state);
  const waiting = scans.filter((scan) => scan.waiting);

  const showScreen = (index: number) => {
    const node = rail.current;
    if (!node || node.scrollWidth <= node.clientWidth) return;

    const phone = node.children[index] as HTMLElement;
    node.scrollTo({
      left: phone.offsetLeft - node.offsetLeft - (node.clientWidth - phone.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const act = (action: ReceivingAction) => {
    dispatch(action);
    showScreen(SCREEN_FOR[action]);
  };

  const press = (action: ReceivingAction) => {
    setAutoplay(false);
    act(action);
  };

  useInterval(
    () => {
      const action = SCRIPT[scriptStep.current++ % SCRIPT.length];
      if (action) act(action);
    },
    1900,
    autoplay && visible,
  );

  return (
    <Story>
      <StoryHead
        align="center"
        eyebrow="WMS Mobile"
        title={['Keeps scanning when', 'the signal drops.']}
        lead="Warehouses are steel buildings full of steel racking, and coverage is worst where the stock is. So the phone carries its own database, about 9,500 records, and syncs when it can."
      />

      <div
        ref={rail}
        className={cn(styles.rail, !online && styles.offline)}
        data-testid="mobile-rail"
        data-reveal=""
        data-exit="stage"
        onPointerDown={() => setAutoplay(false)}
      >
        <AppScreen title="Goods Receive" isRoot>
          <div className={styles.body}>
            <small>INBOUND TASK BREAKDOWN</small>
            {queueCounts(state).map((queue) => (
              <div
                key={`${queue.id}-${queue.count}`}
                className={cn(styles.queue, complete && styles.changed)}
              >
                <span>
                  {queue.id}
                  {queue.id === 'MRN' ? (
                    <em>{complete ? 'All received' : `Receiving ${received} of ${ORDERED}`}</em>
                  ) : null}
                </span>
                <b>{queue.count}</b>
              </div>
            ))}
          </div>
        </AppScreen>

        <AppScreen title="MRN Detail">
          <div className={styles.body}>
            <div className={styles.receipt}>
              <b>GR20260904-001</b>
              <span className={cn(styles.chip, complete && styles.chipDone)}>
                {complete ? 'Closed' : 'Pending Receipt'}
              </span>
            </div>

            <div className={cn(styles.card, complete && styles.done)}>
              {scans.length > 0 ? <u key={scans.length} /> : null}
              <small className={styles.code}>04.37135.9940</small>
              <b className={styles.material}>BELLOWS PIPE</b>
              <div className={styles.counts}>
                <div>
                  <b>{ORDERED}</b>Request
                </div>
                <div className={styles.received}>
                  <b>{received}</b>Received
                </div>
                <div className={styles.remain}>
                  <b>{ORDERED - received}</b>Remain
                </div>
              </div>
              <div className={styles.progress}>
                <i style={{ transform: `scaleX(${received / ORDERED})` }} />
              </div>
            </div>

            <small>LAST SCANS</small>
            {scans.length > 0 ? (
              scans.slice(0, SCAN_SIZE).map((scan) => (
                <div key={scan.id} className={styles.scan}>
                  <b>+{SCAN_SIZE} pcs</b>
                  <span className={cn(scan.waiting && styles.waiting)}>
                    {scan.waiting ? 'On this phone' : 'Synced'}
                  </span>
                </div>
              ))
            ) : (
              <p className={styles.empty}>Point the camera at a label.</p>
            )}
          </div>
          <div className={styles.scanButton}>SCAN LABEL</div>
        </AppScreen>

        <AppScreen title="Local Database">
          <div className={styles.body}>
            <div className={cn(styles.card, styles.sync)}>
              <div>
                <small>LAST SYNC</small>
                <b>{online ? 'Just now' : 'No signal'}</b>
              </div>
              <div className={styles.records}>
                <b>{recordCount(state)}</b>RECORDS
              </div>
            </div>

            <small>WAITING TO SYNC</small>
            {waiting.length > 0 ? (
              waiting.map((scan) => (
                <div key={scan.id} className={styles.scan}>
                  <b>GR20260904-001</b>
                  <span className={styles.waiting}>+{SCAN_SIZE} pcs</span>
                </div>
              ))
            ) : (
              <p className={styles.empty}>Nothing. Everything is on the server.</p>
            )}

            <small>DATA MANAGEMENT</small>
            {MAINTENANCE.map((item) => (
              <div key={item.title} className={cn(styles.queue, styles.link)}>
                <span>
                  {item.title}
                  <em>{item.detail}</em>
                </span>
                <i>›</i>
              </div>
            ))}
          </div>
        </AppScreen>
      </div>

      <div className={styles.panel} data-reveal="" data-exit="stage">
        <div>
          <h3>Try it offline.</h3>
          <p>
            Receive a delivery of {ORDERED}. Turn the signal off halfway and keep going. All three
            screens follow.
          </p>
        </div>
        <div>
          <div className={styles.actions}>
            <Button onClick={() => press('scan')} disabled={complete}>
              Scan {SCAN_SIZE} items
            </Button>
            <Button variant="secondary" onClick={() => press('signal')} pressed={!online}>
              {online ? 'Turn signal off' : 'Turn signal on'}
            </Button>
            <Button variant="secondary" onClick={() => press('reset')}>
              Reset
            </Button>
          </div>
          <p className={styles.status} aria-live={autoplay ? 'off' : 'polite'}>
            {note}
          </p>
        </div>
      </div>

      <p className={styles.note}>Rebuilt from the real app, with sample figures.</p>
      <StoryMore id="wms-mobile" />
    </Story>
  );
}
