import { ProjectScene } from '@/components/scenes/ProjectScene';
import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { CountUp } from '@/components/ui/CountUp';
import { Laptop } from '@/components/ui/Device';
import { ScreenStack } from '@/components/ui/ScreenStack';
import { StepSequence } from '@/components/ui/StepSequence';
import { barcodeScreens, barcodeSteps } from '@/data/home';

import styles from './BarcodeStory.module.css';

export function BarcodeStory() {
  return (
    <Story className={styles.ruby}>
      <div className={styles.press} data-exit="stage">
        <StoryHead
          eyebrow="Ruby Barcode System"
          title="Thirty thousand items. Only the labels you need."
        >
          <p className={styles.count}>
            <CountUp value="29,998" seconds={2} />
            <small>rows read in one import</small>
          </p>
        </StoryHead>
        <ProjectScene id="barcode-system" className={styles.printer} />
      </div>

      <StepSequence steps={barcodeSteps} layout="laptop">
        {(active) => (
          <Laptop>
            <ScreenStack active={active}>
              {barcodeScreens.map((screen) => (
                <img key={screen.src} src={screen.src} alt={screen.alt} loading="lazy" />
              ))}
            </ScreenStack>
          </Laptop>
        )}
      </StepSequence>

      <StoryMore id="barcode-system" />
    </Story>
  );
}
