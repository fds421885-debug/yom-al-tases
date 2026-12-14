import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { IntroSequence } from './components/IntroSequence';
import { FoundingCountdownBanner } from './components/FoundingCountdownBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { normalizeRoute, useRouter, type AppRoute } from './router';

const HomePage = lazy(() => import('./pages/HomePage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const HeritagePage = lazy(() => import('./pages/HeritagePage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const StudioPage = lazy(() => import('./pages/StudioPage'));
const ChallengePage = lazy(() => import('./pages/ChallengePage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const SourcesPage = lazy(() => import('./pages/SourcesPage'));

const INTRO_STORAGE_KEY = 'saudi_founding_intro_seen_v1';

function PageLoadingFallback() {
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-4 px-4"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="w-12 h-12 rounded-full border-4 border-golden-sand/30 border-t-deep-heritage animate-spin" />
      <p className="font-body text-sm text-light-on-surface-variant">جارٍ تحميل الصفحة...</p>
    </div>
  );
}

export default function App() {
  const { route } = useRouter();

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return false;
      if (normalizeRoute(window.location.pathname) !== '/') return false;
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return false;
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

  const renderPage = (currentRoute: AppRoute) => {
    switch (currentRoute) {
      case '/':
        return <HomePage introDone={!showIntro} />;
      case '/history':
        return <HistoryPage />;
      case '/heritage':
        return <HeritagePage />;
      case '/experience':
        return <ExperiencePage />;
      case '/quiz':
        return <QuizPage />;
      case '/studio':
        return <StudioPage />;
      case '/challenge':
        return <ChallengePage />;
      case '/gallery':
        return <GalleryPage />;
      case '/sources':
        return <SourcesPage />;
      default:
        return <HomePage introDone={!showIntro} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip flex flex-col bg-light-surface text-light-on-surface">
        <IntroSequence visible={showIntro} onComplete={handleIntroComplete} />

        <FoundingCountdownBanner />

        <Navbar />

        <main className="flex-1 flex flex-col">
          <Suspense fallback={<PageLoadingFallback />}>{renderPage(route)}</Suspense>
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}
