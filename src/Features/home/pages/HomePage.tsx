import { HeroSection } from '../ui/HeroSection';
import { NowShowingSection } from '../ui/NowShowingSection';
import { BenefitsSection } from '../ui/BenefitsSection';

function HomePage ()  {
  return (
    <>
      <HeroSection />
      <div className="px-40">
        <NowShowingSection />
        <BenefitsSection />
      </div>
    </>
  );
};

export default HomePage