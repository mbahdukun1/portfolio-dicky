import { useRef, useState } from 'react';

import { Story, StoryHead } from '@/components/sections/Story';
import { PillGroup } from '@/components/ui/PillGroup';
import { stackRequests, toolGroups } from '@/data/home';
import { useInterval } from '@/hooks/useInterval';
import { useScrollFrame } from '@/hooks/useScrollFrame';
import { useVisible } from '@/hooks/useVisible';
import { cn } from '@/lib/cn';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/motion';
import { cssVars } from '@/lib/style';

import styles from './StackJourney.module.css';

const CLOSED_GAP = 26;
const OPEN_GAP = 104;
const HOP_LAYERS = ['Interface', 'Services', 'Data'];

const LAYERS = [
  {
    name: 'Interface',
    detail: 'React, React Native, Flutter',
    art: 'M32 26h148a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6zM32 66h58a6 6 0 0 1 6 6v108a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V72a6 6 0 0 1 6-6zM116 66h64a6 6 0 0 1 6 6v40a6 6 0 0 1-6 6h-64a6 6 0 0 1-6-6V72a6 6 0 0 1 6-6zM116 132h64a6 6 0 0 1 6 6v42a6 6 0 0 1-6 6h-64a6 6 0 0 1-6-6v-42a6 6 0 0 1 6-6z',
  },
  {
    name: 'Services',
    detail: 'Node.js, NestJS, Express',
    art: 'M34 26h36a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8zM142 26h36a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8h-36a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8zM88 134h36a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H88a8 8 0 0 1-8-8v-36a8 8 0 0 1 8-8zM78 52h56M52 78v82h28M160 78v82h-28',
  },
  {
    name: 'Data',
    detail: 'PostgreSQL, Redis, BullMQ',
    art: 'M30 62a32 32 0 1 0 64 0 32 32 0 1 0-64 0M44 62a18 18 0 1 0 36 0 18 18 0 1 0-36 0M118 30h68v64h-68zM118 51h68M118 72h68M26 126h160M26 146h160M26 166h160M26 186h160',
  },
  {
    name: 'Platform',
    detail: 'Docker, Linux, Git',
    art: 'M34 26h144a8 8 0 0 1 8 8v144a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8zM79 26v160M133 26v160M26 79h160M26 133h160',
  },
];

const REQUEST_OPTIONS = stackRequests.map(({ id, label }) => ({ value: id, label }));

export function StackJourney() {
  const drawing = useRef<SVGSVGElement>(null);
  const [calm] = useState(prefersReducedMotion);
  const [requestId, setRequestId] = useState(stackRequests[0].id);
  const [hop, setHop] = useState(0);
  const visible = useVisible(drawing);

  const request = stackRequests.find((item) => item.id === requestId) ?? stackRequests[0];

  useScrollFrame(() => {
    const node = drawing.current;
    if (!node) return;

    const { innerHeight } = window;
    const { top } = node.getBoundingClientRect();
    const opened = calm ? 1 : clamp((innerHeight * 0.95 - top) / (innerHeight * 0.55));
    node.style.setProperty('--gap', `${CLOSED_GAP + (OPEN_GAP - CLOSED_GAP) * opened}`);
  });

  useInterval(() => setHop((index) => (index + 1) % HOP_LAYERS.length), 2200, visible && !calm);

  return (
    <Story id="stack">
      <StoryHead title={['Follow one request', 'down the stack.']} />

      <div className={styles.layout} data-exit="stage">
        <svg
          ref={drawing}
          className={styles.drawing}
          viewBox="0 0 690 560"
          role="img"
          aria-label="Four layers: interface, services, data, and platform"
        >
          {LAYERS.map((layer, index) => (
            <g
              key={layer.name}
              className={cn(styles.layer, index === hop && styles.lit)}
              style={cssVars({ '--layer': index })}
            >
              <path
                className={styles.side}
                d="M60 130 L250 225 L440 130 L440 146 L250 241 L60 146Z"
              />
              <path className={styles.face} d="M250 35 L440 130 L250 225 L60 130Z" />
              <path
                className={styles.art}
                transform="matrix(.894 .447 -.894 .447 250 35)"
                d={layer.art}
              />
              <path className={styles.lead} d="M440 138H482" />
              <text x="492" y="136">
                {layer.name}
              </text>
              <text x="492" y="157" className={styles.detail}>
                {layer.detail}
              </text>
            </g>
          )).reverse()}
          <circle
            className={cn(styles.packet, hop > 0 && styles.moving)}
            style={cssVars({ '--layer': hop })}
            r="7"
            cx="250"
            cy="130"
          />
        </svg>

        <div>
          <PillGroup
            label="Example request"
            options={REQUEST_OPTIONS}
            value={requestId}
            onChange={(id) => {
              setRequestId(id);
              setHop(0);
            }}
          />
          <p className={styles.trigger}>{request.trigger}</p>
          <p className={styles.verb}>{request.verb}</p>
          <ol className={styles.hops}>
            {request.hops.map((item, index) => (
              <li key={HOP_LAYERS[index]} className={cn((calm || index === hop) && styles.current)}>
                <b>{HOP_LAYERS[index]}</b>
                <span>{item.tech}</span>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className={styles.tools} data-reveal="stagger">
        {toolGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.items}</p>
          </div>
        ))}
      </div>
    </Story>
  );
}
