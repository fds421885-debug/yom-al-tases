import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, User } from 'lucide-react';
import { TIMELINE_ERAS, type EraId } from '../data/heritageData';
import { HeritageArtwork } from '../components/HeritageArtwork';
import { PillarMotifPattern, type HeritagePatternType } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';
import { useMotionConfig } from '../hooks/useMotionConfig';

const ERA_TAB_STYLE: Record<EraId, { pattern: HeritagePatternType; accent: string }> = {
  'first-state': { pattern: 'diamonds', accent: '#7CE8E1' },
  'second-state': { pattern: 'chevrons', accent: '#DCD5FA' },
  'third-state': { pattern: 'arches', accent: '#F6A593' },
  kingdom: { pattern: 'peaks', accent: '#F48FB1' },
};

export default function HistoryPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const { prefersReducedMotion } = useMotionConfig();

  const activeEra = TIMELINE_ERAS[activeIndex];
  const progressPercent = ((activeIndex + 1) / TIMELINE_ERAS.length) * 100;

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-primary-container text-light-on-primary py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="royal-emerald" accentHex="#C8A45D" opacityClass="opacity-32" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/30 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs sm:text-sm font-bold text-golden-sand">
              مسيرة ثلاثة قرون
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              حكاية التأسيس عبر أربع محطات خالدة
            </h1>
            <p className="font-body text-sm sm:text-lg text-light-surface-dim leading-relaxed">
              تتبّع مسيرة الدولة السعودية منذ تأسيسها في الدرعية عام 1727م وحتى توحيد المملكة العربية السعودية، وتعرّف على القادة والأحداث المفصلية.
            </p>
          </div>
          <span className="font-mono text-2xl sm:text-3xl font-bold text-golden-sand tabular-nums shrink-0">
            1727م — 1932م
          </span>
        </div>
      </section>

      {/* Interactive 4-Station Timeline */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 flex flex-col gap-6 sm:gap-8">
        {/* Progress Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-label text-light-on-surface-variant">
            <span>تقدم الرحلة التاريخية</span>
            <span className="font-mono tabular-nums font-bold text-light-primary">
              المحطة {activeIndex + 1} من {TIMELINE_ERAS.length}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-light-surface-container-highest overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-l from-golden-sand to-saudi-green"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* 4 Station Tabs */}
        <div
          role="tablist"
          aria-label="محطات التأسيس"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {TIMELINE_ERAS.map((era, idx) => {
            const isActive = idx === activeIndex;
            const tabTheme = ERA_TAB_STYLE[era.id];
            return (
              <button
                key={era.id}
                type="button"
                role="tab"
                id={`st-${era.id}`}
                aria-selected={isActive}
                aria-controls={`sp-${era.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative overflow-hidden flex flex-col items-start gap-1 p-4 sm:p-5 rounded-xl text-right transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand ${
                  isActive
                    ? `${era.badgeClass} border-2 border-golden-sand shadow-md`
                    : 'bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high'
                }`}
              >
                {isActive && (
                  <>
                    <PillarMotifPattern
                      type={tabTheme.pattern}
                      accentHex={tabTheme.accent}
                      opacityClass="opacity-35"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/25 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </>
                )}
                <span
                  className={`relative z-10 font-mono text-xs sm:text-sm tabular-nums ${
                    isActive ? 'opacity-90' : 'text-light-secondary'
                  }`}
                >
                  {era.yearHijri.split('–')[0].trim()} / {era.mobileTabLabel}
                </span>
                <span className="relative z-10 font-headline text-sm sm:text-lg font-bold leading-snug">
                  {era.shortTabTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Station Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEra.id}
            role="tabpanel"
            id={`sp-${activeEra.id}`}
            aria-labelledby={`st-${activeEra.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center p-5 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              {/* Visual Frame */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                <div className="w-full h-60 sm:h-80 rounded-xl overflow-hidden border border-golden-sand/50 bg-light-primary-container">
                  {activeEra.imageUrl && !imgErrors[activeEra.id] ? (
                    <img
                      src={activeEra.imageUrl}
                      alt={activeEra.imageAlt}
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activeEra.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HeritageArtwork
                      kind={activeEra.artworkKind || 'masmak-1902'}
                      title={activeEra.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <span className="font-label text-xs text-light-on-surface-variant text-center">
                  {activeEra.imageCaption}
                </span>
              </div>

              {/* Station Content */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-label text-xs sm:text-sm font-bold ${activeEra.badgeClass}`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>{activeEra.leader}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-light-secondary tabular-nums">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {activeEra.yearHijri} / {activeEra.yearGregorian} — {activeEra.location}
                    </span>
                  </span>
                </div>

                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
                  {activeEra.title}
                </h2>

                <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                  {activeEra.description}
                </p>

                <ul className="flex flex-col gap-2 py-1">
                  {activeEra.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 font-body text-sm sm:text-base text-light-on-surface"
                    >
                      <CheckCircle2 className="w-4 h-4 text-saudi-green shrink-0 mt-1" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <details className="p-4 rounded-xl bg-light-surface-container border border-light-outline-variant">
                  <summary className="font-label text-sm sm:text-base font-bold text-light-primary cursor-pointer">
                    تفاصيل إضافية عن هذه المحطة
                  </summary>
                  <p className="font-body text-sm sm:text-base text-light-on-surface-variant pt-2.5 leading-relaxed">
                    {activeEra.detailNote}
                  </p>
                </details>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <SourcePopover referenceIds={activeEra.referenceIds} />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeIndex === 0}
                      onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container hover:bg-light-surface-container-high disabled:opacity-40 text-light-primary font-label text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>السابقة</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeIndex === TIMELINE_ERAS.length - 1}
                      onClick={() =>
                        setActiveIndex((prev) =>
                          Math.min(TIMELINE_ERAS.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary hover:bg-light-primary-container disabled:opacity-40 text-light-on-primary font-label text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-not-allowed"
                    >
                      <span>التالية</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Sub-Milestones Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeEra.milestones.map((ms) => (
                <div
                  key={ms.id}
                  className="p-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2"
                >
                  <span className="font-mono text-xs font-semibold text-light-secondary tabular-nums">
                    {ms.yearHijri} · {ms.yearGregorian}
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-light-primary">
                    {ms.title}
                  </h3>
                  <span className="font-label text-xs font-bold text-saudi-green">
                    {ms.subtitle}
                  </span>
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {ms.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
