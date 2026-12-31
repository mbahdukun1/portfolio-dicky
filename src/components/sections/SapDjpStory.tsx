import { ProjectScene } from '@/components/scenes/ProjectScene';
import { Story, StoryHead, StoryMore, StoryPoints } from '@/components/sections/Story';

import styles from './SceneStage.module.css';

export function SapDjpStory() {
  return (
    <Story>
      <StoryHead
        align="center"
        eyebrow="SAP DJP"
        title={['Tax numbers that find', 'their way back.']}
        lead="Invoices leave SAP Business One, reach Coretax through Pajak Express, and return with an official number, a status, and a PDF on the same record."
      />

      <div data-reveal="" data-exit="stage">
        <ProjectScene id="sap-djp" whole className={styles.stage} />
      </div>

      <StoryPoints
        points={[
          {
            title: 'Checked before it leaves.',
            text: 'NPWP and NIK are validated first, so a wrong number is caught at the desk.',
          },
          {
            title: 'On a schedule, or right now.',
            text: 'Documents sync by themselves, and a corrected one can be sent again by hand.',
          },
          {
            title: 'Rules in one place.',
            text: 'When the regulation changes, the middleware changes. SAP stays as it is.',
          },
        ]}
      />
      <StoryMore id="sap-djp" align="center" />
    </Story>
  );
}
