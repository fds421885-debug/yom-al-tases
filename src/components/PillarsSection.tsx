import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Compass,
  ExternalLink,
  HeartHandshake,
  Mountain,
  Shield,
  Trees,
  X,
} from 'lucide-react';
import { CULTURAL_PILLARS, type CulturalPillar } from '../data/heritageData';
import { getReferencesByIds } from '../data/references';
import { PillarMotifPattern } from './NajdiPatterns';
import { useMotionConfig } from '../hooks/useMotionConfig';

function PillarIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: CulturalPillar['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'coffee':
      return <Coffee className={className} />;
    case 'heart':
      return <HeartHandshake className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'tree':
      return <Trees className={className} />;
    case 'mountain':
      return <Mountain className={className} />;
  }
}

export function PillarsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { prefersReducedMotion } = useMotionConfig();

  const selectedPillar = selectedIndex !== null ? CULTURAL_PILLARS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % CULTURAL_PILLARS.length
        );
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + CULTURAL_PILLARS.length) % CULTURAL_PILLARS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedIndex]);

  return (
    <section id="pillars" className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-20">
      {/* Section Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-10 sm:mb-12"
      >
        <div className="flex flex-col gap-2 max-w-prose">
          <span className="font-label text-xs sm:text-sm font-bold text-light-secondary">
            قيمنا الأصيلة · 6 ركائز ثقافية
          </span>
          <h2 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold text-light-primary text-balance">
            ست ركائز تصنع هويتنا السعودية
          </h2>
        </div>

        <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-md text-pretty">
          ألوان مستلهمة من النسيج السعودي التراثي، تجسّد الكرم والجود والرؤية والفزعة والأصالة والطموح. اضغط على أي ركيزة لاستكشاف قصتها التراثية.
        </p>
      </motion.div>

      {/* 6 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {CULTURAL_PILLARS.map((pillar, index) => (
          <motion.button
            key={pillar.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 'some' }}
            transition={{
              duration: 0.5,
              delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            className={`group relative overflow-hidden h-full text-right flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-golden-sand/50 shadow-sm hover:shadow-xl transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer ${pillar.bgClass} ${pillar.textClass}`}
          >
            {/* Woven Heritage Pattern Background matching Reference Strips */}
            <PillarMotifPattern type={pillar.patternType} accentHex={pillar.accentHex} opacityClass="opacity-42" />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col gap-3 w-full">
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-xs opacity-85">{pillar.shortTag}</span>
                  <h3 className="font-headline text-xl sm:text-2xl font-bold leading-snug">
                    {pillar.title}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 border border-white/25 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                  <PillarIcon name={pillar.iconName} className="w-5 h-5" />
                </span>
              </div>

              <p className="font-body text-sm sm:text-base opacity-95 leading-relaxed">
                {pillar.summary}
              </p>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between w-full text-xs sm:text-sm font-label font-bold">
              <span>اقرأ القصة التراثية</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Pillar Detail Modal */}
      <AnimatePresence>
        {selectedPillar && selectedIndex !== null && (
          <motion.div
            key="pillar-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-6 bg-[#002819]/75 overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pillar-modal-title"
          >
            <motion.div
              key={selectedPillar.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-2xl overflow-hidden bg-light-surface-container-lowest text-light-on-surface border-2 border-golden-sand shadow-2xl"
            >
              {/* Modal Heritage Color Header */}
              <div
                className={`relative shrink-0 overflow-hidden p-4 sm:p-7 ${selectedPillar.bgClass} ${selectedPillar.textClass}`}
              >
                <PillarMotifPattern
                  type={selectedPillar.patternType}
                  accentHex={selectedPillar.accentHex}
                  opacityClass="opacity-35"
                />
                <div
                  className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/30 via-black/10 to-transparent"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-start justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/15 border border-white/30 shrink-0">
                      <PillarIcon name={selectedPillar.iconName} className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-xs sm:text-sm opacity-90 truncate">
                        {selectedPillar.shortTag} · ركيزة {selectedIndex + 1} من 6
                      </p>
                      <h3
                        id="pillar-modal-title"
                        className="font-display text-xl sm:text-3xl font-bold mt-0.5 leading-snug"
                      >
                        {selectedPillar.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="إغلاق نافذة التفاصيل"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/20 hover:bg-black/35 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body Content (Scrollable on Mobile) */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7 flex flex-col gap-4 sm:gap-5">
                <p className="font-body text-sm sm:text-lg leading-relaxed text-light-on-surface">
                  {selectedPillar.story}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant">
                    <h4 className="font-label text-xs font-bold text-light-secondary mb-1.5">
                      الرمز التراثي
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-light-on-surface leading-relaxed">
                      {selectedPillar.heritageSymbol}
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant">
                    <h4 className="font-label text-xs font-bold text-light-secondary mb-1.5">
                      السياق التاريخي
                    </h4>
                    <p className="font-body text-xs sm:text-sm text-light-on-surface leading-relaxed">
                      {selectedPillar.historicalContext}
                    </p>
                  </div>
                </div>

                <div className="py-3 px-4 rounded-xl bg-light-surface-container text-light-primary border border-golden-sand/40 flex flex-col gap-2 text-center">
                  <p className="font-headline text-sm sm:text-lg font-semibold">
                    {selectedPillar.reflection}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {getReferencesByIds(selectedPillar.referenceIds).map((ref) => (
                      <a
                        key={ref.id}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-label font-bold text-light-secondary hover:text-light-primary underline underline-offset-4"
                      >
                        <span>{ref.title}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Navigation (Always Visible) */}
              <div className="shrink-0 flex items-center justify-between gap-2.5 sm:gap-3 px-4 py-3 sm:px-7 sm:py-4 border-t border-light-outline-variant bg-light-surface-container-lowest">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + CULTURAL_PILLARS.length) % CULTURAL_PILLARS.length
                    )
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-full bg-light-surface-container hover:bg-light-surface-container-high text-light-primary font-label text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowRight className="w-4 h-4 shrink-0" />
                  <span>الركيزة السابقة</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % CULTURAL_PILLARS.length)
                  }
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>الركيزة التالية</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
