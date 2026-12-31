import { Fragment } from 'react';

import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { WmsDashboard } from '@/components/sections/WmsDashboard';
import { WmsSteps } from '@/components/sections/WmsSteps';

import styles from './WmsStory.module.css';

const ROUTE = [
  { name: 'WMS console', detail: 'React, TypeScript' },
  { name: 'Middleware', detail: 'NestJS, BullMQ, Redis' },
  { name: 'Oracle NetSuite', detail: 'System of record' },
];

export function WmsStory() {
  return (
    <Story id="cases">
      <StoryHead
        align="center"
        eyebrow="WMS"
        title={['One console.', 'Around 40 sites.']}
        lead="NetSuite knows a warehouse as a number. The floor needs to know which bin a part sits in, who is holding it, and that 795 arrived against an order for 800. WMS holds that detail and keeps both sides in agreement."
      />

      <WmsDashboard />
      <WmsSteps />

      <div className={styles.sync} data-reveal="" data-exit="stage">
        <div>
          <h3>Run the sync again. Nothing duplicates.</h3>
          <p>
            Every record is written against its ERP document id, so a repeated or interrupted sync
            ends in the same place. Slow jobs wait in a queue instead of blocking the screen.
          </p>
        </div>

        <div>
          {ROUTE.map((node, index) => (
            <Fragment key={node.name}>
              {index > 0 ? (
                <div className={styles.wire} aria-hidden="true">
                  <i />
                  <i />
                </div>
              ) : null}
              <div className={styles.node}>
                <b>{node.name}</b>
                <span>{node.detail}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      <StoryMore id="wms" />
    </Story>
  );
}
