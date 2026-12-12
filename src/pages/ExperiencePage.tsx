import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Coffee,
  Hammer,
  Home,
  Package,
  Sofa,
  Store,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  PAST_LIFE_ORDER,
  PAST_LIFE_SPOTS,
  type PastLifeSpotId,
} from '../data/pastLifeData';
import { PastLifeVillageScene } from '../components/HeritageArtwork';
import { PillarMotifPattern, type HeritagePatternType } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';
import { useMotionConfig } from '../hooks/useMotionConfig';

const SPOT_PATTERN: Record<PastLifeSpotId, { pattern: HeritagePatternType; accent: string }> = {
  souq: { pattern: 'diamonds', accent: '#7CE8E1' },
  majlis: { pattern: 'peaks', accent: '#F48FB1' },
  house: { pattern: 'sunburst', accent: '#EBCE7B' },
  crafts: { pattern: 'chevrons', accent: '#DCD5FA' },
  tools: { pattern: 'palms', accent: '#B9E87C' },
  hospitality: { pattern: 'royal-emerald', accent: '#C8A45D' },
};

function SpotIcon({ id, className = 'w-4 h-4' }: { id: PastLifeSpotId; className?: string }) {
  switch (id) {
    case 'souq':
      return <Store className={className} />;
    case 'majlis':
      return <Sofa className={className} />;
    case 'house':
      return <Home className={className} />;
    case 'crafts':
      return <Hammer className={className} />;
    case 'tools':
      return <Package className={className} />;
    case 'hospitality':
      return <Coffee className={className} />;
  }
}

export default function ExperiencePage() {
  const [activeSpotId, setActiveSpotId] = useState<PastLifeSpotId>('majlis');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const { prefersReducedMotion } = useMotionConfig();

  const playChime = useCallback(
    (hz: number) => {
      if (!soundEnabled || typeof window === 'undefined') return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.36);
        setTimeout(() => void ctx.close(), 450);
      } catch {
        // ignore audio errors
      }
    },
    [soundEnabled]
  );

  const handleSelectSpot = (id: PastLifeSpotId) => {
    setActiveSpotId(id);
    playChime(PAST_LIFE_SPOTS[id].toneHz);
  };

  const spot = PAST_LIFE_SPOTS[activeSpotId];

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-terracotta text-light-on-terracotta py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="arches" accentHex="#F6A593" opacityClass="opacity-35" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              مشهد تفاعلي ثنائي الأبعاد
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              عِش يومًا من الماضي السعودي
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <p className="font-body text-sm sm:text-base max-w-md opacity-95 leading-relaxed">
              اضغط على أي معلم في القرية لاستكشاف تفاصيل السوق القديم، المجلس، البيت النجدي، والحرف اليدوية.
            </p>
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-pressed={soundEnabled}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-light-primary/80 text-light-on-primary border border-golden-sand/60 font-label text-xs font-bold shrink-0 cursor-pointer hover:bg-light-primary"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-golden-sand" />
                  <span>الصوت مفعّل</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>صوت تفاعلي (صامت)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main 2D Scene + Inspector Grid */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Interactive 2D Village Scene (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl overflow-hidden border-2 border-golden-sand shadow-lg bg-light-primary">
            <PastLifeVillageScene />

            {/* Overlay Hotspot Pins */}
            {PAST_LIFE_ORDER.map((id) => {
              const s = PAST_LIFE_SPOTS[id];
              const isSelected = id === activeSpotId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectSpot(id)}
                  style={{ top: s.desktopPos.top, right: s.desktopPos.right }}
                  aria-pressed={isSelected}
                  className={`absolute px-2.5 sm:px-3.5 py-1.5 rounded-full border-2 shadow-md font-label text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-transform duration-150 cursor-pointer hover:scale-105 ${
                    s.badgeClass
                  } ${
                    isSelected
                      ? 'border-golden-sand ring-4 ring-golden-sand/40 scale-105 z-20'
                      : 'border-light-surface z-10'
                  } ${s.mobileSceneVisible ? 'inline-flex' : 'hidden sm:inline-flex'}`}
                >
                  <SpotIcon id={id} className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="whitespace-nowrap">{s.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile/Quick Landmark Picker Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PAST_LIFE_ORDER.map((id) => {
              const s = PAST_LIFE_SPOTS[id];
              const isSelected = id === activeSpotId;
              const spotTheme = SPOT_PATTERN[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectSpot(id)}
                  className={`relative overflow-hidden p-2.5 rounded-xl font-label text-xs font-bold flex flex-col items-center gap-1 text-center transition-all cursor-pointer ${
                    isSelected
                      ? `${s.badgeClass} border-2 border-golden-sand shadow-md`
                      : 'bg-light-surface-container text-light-primary border border-light-outline-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {isSelected && (
                    <PillarMotifPattern
                      type={spotTheme.pattern}
                      accentHex={spotTheme.accent}
                      opacityClass="opacity-30"
                    />
                  )}
                  <SpotIcon id={id} className="relative z-10 w-4 h-4" />
                  <span className="relative z-10 leading-tight">{s.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Info Inspector Aside (4 cols) */}
        <AnimatePresence mode="wait">
          <motion.aside
            key={spot.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand shadow-sm flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-bold">
                {spot.tag}
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-primary">
                <SpotIcon id={spot.id} className="w-5 h-5" />
              </span>
            </div>

            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
              {spot.title}
            </h2>

            <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              {spot.description}
            </p>

            <div className="p-4 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-1.5">
              <span className="font-label text-xs font-bold text-light-secondary">هل تعلم؟</span>
              <p className="font-body text-sm text-light-on-surface leading-relaxed">
                {spot.didYouKnow}
              </p>
            </div>

            <div className="pt-1">
              <SourcePopover referenceIds={spot.referenceIds} />
            </div>
          </motion.aside>
        </AnimatePresence>
      </section>
    </div>
  );
}
