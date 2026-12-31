import { ProjectScene } from '@/components/scenes/ProjectScene';
import { Story, StoryHead, StoryMore } from '@/components/sections/Story';
import { Phone } from '@/components/ui/Device';
import { ScreenStack } from '@/components/ui/ScreenStack';
import { StepSequence } from '@/components/ui/StepSequence';
import { ondaScreens, ondaSteps } from '@/data/home';

import styles from './SceneStage.module.css';

export function OndaStory() {
  return (
    <Story>
      <StoryHead eyebrow="Onda GT" title={['Every movement', 'is a scan.']} />

      <StepSequence steps={ondaSteps} layout="phone">
        {(active) => (
          <Phone>
            <ScreenStack active={active}>
              {ondaScreens.map((screen) => (
                <img key={screen.src} src={screen.src} alt={screen.alt} loading="lazy" />
              ))}
            </ScreenStack>
          </Phone>
        )}
      </StepSequence>

      <div data-reveal="" data-exit="stage">
        <ProjectScene id="onda-gt" className={styles.belt} />
      </div>

      <StoryMore id="onda-gt" />
    </Story>
  );
}
