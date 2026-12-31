import { BarcodeStory } from '@/components/sections/BarcodeStory';
import { Career } from '@/components/sections/Career';
import { Contact } from '@/components/sections/Contact';
import { Hero } from '@/components/sections/Hero';
import { JuliCakeStory } from '@/components/sections/JuliCakeStory';
import { MobileStory } from '@/components/sections/MobileStory';
import { Numbers } from '@/components/sections/Numbers';
import { OndaStory } from '@/components/sections/OndaStory';
import { ProjectGrid } from '@/components/sections/ProjectGrid';
import { SapDjpStory } from '@/components/sections/SapDjpStory';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Services } from '@/components/sections/Services';
import { StackJourney } from '@/components/sections/StackJourney';
import { Statement } from '@/components/sections/Statement';
import { StockSyncStory } from '@/components/sections/StockSyncStory';
import { TanahPenidaStory } from '@/components/sections/TanahPenidaStory';
import { TennisCamStory } from '@/components/sections/TennisCamStory';
import { WmsStory } from '@/components/sections/WmsStory';
import { WorkOrderStory } from '@/components/sections/WorkOrderStory';

export function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <SelectedWork />
      <WmsStory />
      <MobileStory />
      <WorkOrderStory />
      <TanahPenidaStory />
      <JuliCakeStory />
      <SapDjpStory />
      <OndaStory />
      <BarcodeStory />
      <StockSyncStory />
      <TennisCamStory />
      <StackJourney />
      <Numbers />
      <ProjectGrid />
      <div data-tone="light">
        <Career />
        <Services />
        <Contact />
      </div>
    </>
  );
}
