import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { Phone } from '@/components/ui/Device';
import { ScreenStack } from '@/components/ui/ScreenStack';
import { StepSequence } from '@/components/ui/StepSequence';
import { repairSteps } from '@/data/workOrder';
import { cn } from '@/lib/cn';

import styles from './WorkOrderStory.module.css';

const STATUS_STYLE = {
  Open: styles.progress,
  'On progress': styles.progress,
  Waiting: styles.waiting,
  Finish: styles.finish,
};

function RepairScreen({ index }: { index: number }) {
  const step = repairSteps[index];
  const next = repairSteps[index + 1];
  const past = repairSteps.slice(Math.max(0, index - 3), index).reverse();

  return (
    <div className={styles.screen}>
      <h4>Worker Dashboard</h4>

      <div className={styles.card}>
        <svg
          viewBox="0 0 160 96"
          style={{ backgroundColor: step.background, stroke: step.ink }}
          aria-hidden="true"
        >
          <path d={step.art} />
        </svg>

        <div className={styles.row}>
          <b>DT-005 JKT</b>
          <span className={cn(styles.status, STATUS_STYLE[step.status])}>{step.status}</span>
        </div>

        <div className={styles.dim}>
          Step {index + 1} of {repairSteps.length}
        </div>
        <div className={styles.now}>{step.title}</div>

        <div className={styles.segments}>
          {repairSteps.map((item, position) => (
            <i
              key={item.title}
              className={cn(
                position < index && styles.passed,
                position === index && styles.currentSegment,
              )}
            />
          ))}
        </div>

        <div className={cn(styles.row, styles.dim)}>
          <span>{next ? `Next: ${next.title}` : 'All steps done'}</span>
          <b>{index > 0 ? step.time : ''}</b>
        </div>

        <div className={styles.action} style={{ backgroundColor: step.actionColor }}>
          {step.action}
        </div>
      </div>

      <div className={styles.past}>
        {past.length > 0 ? (
          past.map((item) => <span key={item.title}>{item.title}</span>)
        ) : (
          <div className={styles.dim}>{step.time}</div>
        )}
      </div>
    </div>
  );
}

export function WorkOrderStory() {
  return (
    <Story>
      <StoryHead
        eyebrow="Work Order"
        title={['Nine steps, always', 'in the same order.']}
        lead="A truck comes off the road and someone raises a work order. From there the app names the current step, the next one, the mechanic, and the time already spent."
      />

      <StepSequence
        steps={repairSteps.map(({ title }) => ({ title }))}
        layout="list"
        interval={1900}
      >
        {(active) => (
          <Phone>
            <ScreenStack active={active} className={styles.stack}>
              {repairSteps.map((step, index) => (
                <RepairScreen key={step.title} index={index} />
              ))}
            </ScreenStack>
          </Phone>
        )}
      </StepSequence>

      <StoryMore id="work-order" />
    </Story>
  );
}
