import { useEffect, useRef, useState, type ReactNode } from 'react';

import { PillGroup } from '@/components/ui/PillGroup';
import {
  approvalRows,
  dashboardViews,
  inboundQueues,
  issueRows,
  outboundQueues,
  recentDocuments,
  sites,
  type AlertRow,
  type DashboardPart,
  type Site,
  type WorkQueue,
} from '@/data/wmsDashboard';
import { useInterval } from '@/hooks/useInterval';
import { PHONE, useMediaQuery } from '@/hooks/useMediaQuery';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';

import styles from './WmsDashboard.module.css';

const ICONS: Record<string, string> = {
  truck:
    'M14 18V6H2v11h2M15 18H9M19 18h3v-5l-3-4h-5M5 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  boxes:
    'M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3M7 16.5v5.17M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zM17 16.5l-5-3M17 16.5l4.74-2.85M17 16.5v5.17M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8',
  grid: 'M3 3h7v8H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 15h7v6H3z',
  build: 'M6 22V2h12v20zM10 6h4M10 10h4M10 14h4M10 22v-4h4v4',
  scan: 'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10',
  box: 'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  check: 'M12 22l-9-5V7l9-5 9 5v5M3 7l9 5 9-5M12 12v10M16 19l2 2 4-4',
  house: 'M22 8.3V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.3L12 3zM6 22V12h12v10M6 17h12',
  lock: 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2',
  alert: 'M12 3 2 20h20zM12 9v5M12 17v.5',
  search: 'M3 11a8 8 0 1 0 16 0 8 8 0 1 0-16 0m18 10-4.3-4.3M8 11l2 2 4-4',
  cloud:
    'M2 2l20 20M5.8 5.8A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.3-.2M21.5 16.5A4.5 4.5 0 0 0 17.5 10h-1.8A7 7 0 0 0 10 5',
  refresh: 'M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5',
  pulse: 'M2 12h4l3-9 6 18 3-9h4',
};

const OLD_AFTER_DAYS = 7;
const PAUSE_AFTER_TOUCH = 12_000;
const RECENT_TIMES = ['just now', '3 min ago', '8 min ago', '14 min ago'];

const SIDEBAR: { heading: string; items: [icon: string, label: string][] }[] = [
  { heading: 'MAIN', items: [['grid', 'Dashboard']] },
  {
    heading: 'MENU',
    items: [
      ['boxes', 'Inbound Management'],
      ['truck', 'Outbound Management'],
      ['box', 'Inventory Management'],
      ['history', 'Rollback'],
    ],
  },
  { heading: 'MASTER', items: [['build', 'Master Data']] },
];

const QUICK_ACCESS = [
  {
    icon: 'boxes',
    color: '#10b981',
    title: 'Inbound Management',
    text: 'Receive goods and put them away',
  },
  {
    icon: 'truck',
    color: '#3b82f6',
    title: 'Outbound Management',
    text: 'Pick, pack, and deliver orders',
  },
  {
    icon: 'box',
    color: '#f97316',
    title: 'Inventory Management',
    text: 'Stock levels, bins, and adjustments',
  },
];

function Glyph({ name }: { name: string }) {
  return (
    <svg className={styles.glyph} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function greeting(hour: number): string {
  if (hour < 11) return 'Good morning,';
  if (hour < 15) return 'Good afternoon,';
  if (hour < 18) return 'Good evening,';
  return 'Good night,';
}

function readQueue(queue: WorkQueue, site: Site) {
  const documents = Object.entries(queue.documents).map(([type, counts]) => ({
    type,
    open: Math.round(counts[0] * site.share),
    progress: Math.round((counts[1] ?? 0) * site.share),
  }));
  const open = documents.reduce((sum, item) => sum + item.open, 0);
  const progress = documents.reduce((sum, item) => sum + item.progress, 0);
  const summary = documents
    .filter((item) => item.open + item.progress > 0)
    .map((item) => `${item.type}\u00a0${item.open + item.progress}`)
    .join('\u00a0· ');

  return { open, progress, summary: summary || 'Nothing pending' };
}

function readCount(row: AlertRow, site: Site): number {
  return Math.max(1, Math.round(row.count * site.share));
}

function totalPending(site: Site): number {
  const work = [...outboundQueues, ...inboundQueues].reduce((sum, queue) => {
    const { open, progress } = readQueue(queue, site);
    return sum + open + progress;
  }, 0);
  return approvalRows.reduce((sum, row) => sum + readCount(row, site), work);
}

function useCountTo(target: number, restart: number): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  const lastRestart = useRef(restart);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(target);
      return;
    }

    if (lastRestart.current !== restart) {
      lastRestart.current = restart;
      from.current = 0;
    }

    const start = from.current;
    const startedAt = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = clamp((now - startedAt) / 800);
      from.current = Math.round(start + (target - start) * (1 - (1 - progress) ** 3));
      setShown(from.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, restart]);

  return shown;
}

function QueueRow({ queue, site }: { queue: WorkQueue; site: Site }) {
  const { open, progress, summary } = readQueue(queue, site);
  const hasProgress = Object.values(queue.documents).some((counts) => counts.length > 1);
  const isOld = !site.upToDate && queue.oldestDays >= OLD_AFTER_DAYS;

  return (
    <li>
      <span className={cn(styles.icon, styles[queue.tone])}>
        <Glyph name={queue.icon} />
      </span>
      <div className={styles.rowText}>
        <b>{queue.title}</b>
        <small>{summary}</small>
      </div>
      <p className={styles.tags}>
        <span className={cn(styles.tag, styles.tagOpen)}>Open: {open}</span>
        {hasProgress ? (
          <span className={cn(styles.tag, styles.tagProgress)}>On Progress: {progress}</span>
        ) : null}
        {isOld ? (
          <span className={cn(styles.tag, styles.tagOld)}>{queue.oldestDays}d oldest</span>
        ) : null}
      </p>
    </li>
  );
}

function AlertItem({ row, site }: { row: AlertRow; site: Site }) {
  const count = readCount(row, site);
  const isOld = !site.upToDate && (row.oldestDays ?? 0) >= OLD_AFTER_DAYS;

  return (
    <li>
      <span className={cn(styles.icon, styles[row.tone])}>
        <Glyph name={row.icon} />
      </span>
      <div className={styles.rowText}>
        <b>
          {row.title}
          {row.isFailure ? (
            <span className={cn(styles.tag, styles.tagFailure)}>
              {count} {count === 1 ? 'failure' : 'failures'}
            </span>
          ) : null}
          {isOld ? (
            <span className={cn(styles.tag, styles.tagOld)}>{row.oldestDays}d oldest</span>
          ) : null}
        </b>
        <small>
          {count} {row.detail}
        </small>
      </div>
      <span className={styles.action}>{row.action} &rarr;</span>
    </li>
  );
}

interface PanelProps {
  icon: string;
  tone: string;
  title: string;
  selected: boolean;
  children: ReactNode;
}

function Panel({ icon, tone, title, selected, children }: PanelProps) {
  return (
    <div className={cn(styles.panel, selected && styles.selected)} data-selected={selected}>
      <div className={styles.panelHead}>
        <span style={{ color: tone }}>
          <Glyph name={icon} />
        </span>
        {title}
      </div>
      {children}
    </div>
  );
}

export function WmsDashboard() {
  const board = useRef<HTMLDivElement>(null);
  const heldUntil = useRef(0);
  const visible = useVisible(board, 0.25);
  const isPhone = useMediaQuery(PHONE);
  const [calm] = useState(prefersReducedMotion);
  const [now] = useState(() => new Date());

  const [siteIndex, setSiteIndex] = useState(0);
  const [viewIndex, setViewIndex] = useState(0);
  const [latest, setLatest] = useState(0);
  const [refreshes, setRefreshes] = useState(0);

  const site = sites[siteIndex];
  const activeView = isPhone && viewIndex === 0 ? 1 : viewIndex;
  const view = dashboardViews[activeView];
  const isSelected = (part: DashboardPart) => view.part === part;
  const pending = useCountTo(visible || refreshes > 0 ? totalPending(site) : 0, refreshes);

  const hold = () => {
    heldUntil.current = Date.now() + PAUSE_AFTER_TOUCH;
  };

  useInterval(
    () => {
      if (Date.now() > heldUntil.current) {
        setViewIndex((index) => (index + 1) % dashboardViews.length);
      }
    },
    4200,
    visible && !isPhone && !calm,
  );
  useInterval(() => setLatest((index) => index + 1), 3600, visible && !calm);

  const recent = RECENT_TIMES.map((time, index) => {
    const position = latest - index + recentDocuments.length * RECENT_TIMES.length;
    return { time, order: latest - index, ...recentDocuments[position % recentDocuments.length] };
  });

  return (
    <div className={styles.wrap}>
      <div className={styles.top} data-reveal="">
        <h3>The day opens on what is waiting.</h3>
        <div>
          <PillGroup
            label="Dashboard view"
            options={dashboardViews
              .map((item, index) => ({ value: index, label: item.label }))
              .slice(isPhone ? 1 : 0)}
            value={activeView}
            onChange={(index) => {
              hold();
              setViewIndex(index);
            }}
          />
          <p>{view.text}</p>
        </div>
      </div>

      <div className={styles.bleed} data-reveal="" data-exit="stage">
        <div
          ref={board}
          className={cn(styles.board, view.part && styles.focused)}
          onPointerDown={hold}
        >
          <aside className={styles.sidebar} aria-hidden="true">
            <p>
              <b>WMS</b>Inline
            </p>
            {SIDEBAR.map((group) => (
              <div key={group.heading}>
                <small>{group.heading}</small>
                {group.items.map(([icon, label]) => (
                  <span key={label} className={cn(label === 'Dashboard' && styles.currentPage)}>
                    <Glyph name={icon} />
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </aside>

          <div className={styles.main}>
            <div className={styles.tab}>
              <b>Dashboard</b>
            </div>

            <div className={styles.page}>
              <div className={styles.banner}>
                <div className={styles.watermark}>
                  <Glyph name="boxes" />
                </div>

                <div>
                  <small>{greeting(now.getHours())}</small>
                  <h4>System Administrator</h4>
                  <p>
                    Here is what is happening in your warehouses today. Pick up open work below or
                    jump straight into a module.
                  </p>
                  <div className={styles.chips}>
                    <span>
                      <Glyph name="build" />
                      PT Indonesia Equipment Line
                    </span>
                    <span>
                      <Glyph name="house" />
                      {site.chip}
                    </span>
                    <span>
                      <Glyph name="history" />
                      {now.toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <div className={styles.quick}>
                  <small>QUICK ACCESS</small>
                  {QUICK_ACCESS.map((item) => (
                    <div key={item.title}>
                      <i style={{ backgroundColor: item.color }}>
                        <Glyph name={item.icon} />
                      </i>
                      <span>
                        <b>{item.title}</b>
                        {item.text}
                      </span>
                      <em>&rarr;</em>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.body}>
                <div className={styles.bodyHead}>
                  <div>
                    <h4>Today&apos;s Work</h4>
                    <p>
                      Everything still open, in progress, or waiting for approval in your
                      warehouses.
                    </p>
                    <p className={styles.updated}>Updated just now · Auto-refresh: 1m</p>
                  </div>

                  <div className={styles.controls}>
                    <label>
                      <Glyph name="house" />
                      <select
                        aria-label="Warehouse"
                        value={siteIndex}
                        onChange={(event) => setSiteIndex(Number(event.target.value))}
                      >
                        {sites.map((item, index) => (
                          <option key={item.label} value={index}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className={styles.total}>
                      <small>TOTAL PENDING</small>
                      <b data-testid="wms-total">{pending.toLocaleString('en-US')}</b>
                    </div>

                    <button
                      type="button"
                      aria-label="Refresh"
                      onClick={() => {
                        setRefreshes((count) => count + 1);
                        setLatest((index) => index + 1);
                      }}
                    >
                      <span
                        key={refreshes}
                        className={cn(styles.refresh, refreshes > 0 && styles.spinning)}
                      >
                        <Glyph name="refresh" />
                      </span>
                    </button>
                  </div>
                </div>

                <div className={styles.three}>
                  <Panel icon="truck" tone="#2563eb" title="Outbound" selected={isSelected('work')}>
                    <ul>
                      {outboundQueues.map((queue) => (
                        <QueueRow key={queue.id} queue={queue} site={site} />
                      ))}
                    </ul>
                  </Panel>
                  <Panel icon="boxes" tone="#059669" title="Inbound" selected={isSelected('work')}>
                    <ul>
                      {inboundQueues.map((queue) => (
                        <QueueRow key={queue.id} queue={queue} site={site} />
                      ))}
                    </ul>
                  </Panel>
                  <Panel
                    icon="lock"
                    tone="#e11d48"
                    title="Needs Your Approval"
                    selected={isSelected('approve')}
                  >
                    <ul>
                      {approvalRows.map((row) => (
                        <AlertItem key={row.id} row={row} site={site} />
                      ))}
                    </ul>
                  </Panel>
                </div>

                <div className={styles.two}>
                  <Panel
                    icon="alert"
                    tone="#ea580c"
                    title="Issues & Sync Errors"
                    selected={isSelected('issue')}
                  >
                    <ul>
                      {issueRows.map((row) => (
                        <AlertItem key={row.id} row={row} site={site} />
                      ))}
                    </ul>
                  </Panel>
                  <Panel
                    icon="history"
                    tone="#64748b"
                    title="Recent Activity"
                    selected={isSelected('health')}
                  >
                    <ul className={styles.recent}>
                      {recent.map((item, index) => (
                        <li key={item.order} className={cn(index === 0 && styles.arriving)}>
                          <div className={styles.rowText}>
                            <b>{item.id}</b>
                            <small>
                              <i style={{ backgroundColor: item.color }} />
                              {item.status} · {item.kind}
                            </small>
                          </div>
                          <time>{item.time}</time>
                        </li>
                      ))}
                    </ul>
                    <div className={styles.health}>
                      <span style={{ color: '#059669' }}>
                        <Glyph name="pulse" />
                      </span>
                      <span>
                        Oracle API Sync Health: <b>{site.syncHealth}%</b>
                      </span>
                      <span>
                        Operational SLA: <b>{site.sla}%</b>
                      </span>
                    </div>
                  </Panel>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className={styles.note}>Rebuilt from the real dashboard, with sample figures.</p>
    </div>
  );
}
