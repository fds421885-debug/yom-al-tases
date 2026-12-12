import { HeroSection } from '../components/HeroSection';
import { PillarsSection } from '../components/PillarsSection';
import { PortalCardsSection } from '../components/PortalCardsSection';

interface HomePageProps {
  introDone: boolean;
}

export default function HomePage({ introDone }: HomePageProps) {
  return (
    <>
      <HeroSection introDone={introDone} />
      <PillarsSection />
      <PortalCardsSection />
    </>
  );
}
