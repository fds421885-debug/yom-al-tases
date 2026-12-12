import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { IntroSequence } from './components/IntroSequence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { TimelineSection } from './components/TimelineSection';
import { QuizSection } from './components/QuizSection';
import { ReferencesSection } from './components/ReferencesSection';
import { Footer } from './components/Footer';

const INTRO_STORAGE_KEY = 'saudi_founding_intro_seen_v1';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return false;
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  }, []);

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip flex flex-col bg-light-surface text-light-on-surface">
        <IntroSequence visible={showIntro} onComplete={handleIntroComplete} />

        <Navbar />

        <main className="flex-1 flex flex-col">
          <HeroSection introDone={!showIntro} />
          <PillarsSection />
          <TimelineSection />
          <QuizSection />
          <ReferencesSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}
