import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, ExternalLink, Landmark, MapPin, User } from 'lucide-react';
import { TIMELINE_ERAS } from '../data/heritageData';
import { getReferencesByIds } from '../data/references';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { TreeOfLifeSvg } from './TreeOfLifeSvg';

export function TimelineSection() {
  const [activeEraIndex, setActiveEraIndex] = useState(0);
  const [activeMilestoneId, setActiveMilestoneId] = useState(
    TIMELINE_ERAS[0].milestones[0].id
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const { prefersReducedMotion } = useMotionConfig();

  const currentEra = TIMELINE_ERAS[activeEraIndex];
  const progressPercent = ((activeEraIndex + 1) / TIMELINE_ERAS.length) * 100;

  const handleSelectEra = (index: number) => {
    setActiveEraIndex(index);
    setActiveMilestoneId(TIMELINE_ERAS[index].milestones[0].id);
  };

  const activeMilestone =
    currentEra.milestones.find((m) => m.id === activeMilestoneId) ?? currentEra.milestones[0];

  return (
    <section
      id="timeline"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs sm:text-sm font-bold text-light-secondary">
              الخط الزمني التفاعلي · 1139هـ — الحاضر
            </span>
            <h2 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold text-light-primary text-balance">
              محطات التأسيس عبر ثلاثة قرون
            </h2>
          </div>

          <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-md">
            تتبّع مسيرة الدول السعودية الثلاث من انطلاقة الدرعية إلى توحيد المملكة العربية السعودية.
          </p>
        </motion.div>

        {/* Animated Historical Progress Track + Era Selector Tabs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 mb-8"
        >
          {/* Progress Rail */}
          <div className="relative h-1.5 w-full rounded-full bg-light-surface-container-highest overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-l from-light-primary via-saudi-green to-golden-sand rounded-full"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Era Tabs */}
          <div
            role="tablist"
            aria-label="حقب الدولة السعودية"
            className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-light-surface-container border border-light-outline-variant w-full sm:w-fit"
          >
            {TIMELINE_ERAS.map((era, idx) => {
              const isSelected = idx === activeEraIndex;
              return (
                <button
                  key={era.id}
                  role="tab"
                  id={`tab-${era.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${era.id}`}
                  onClick={() => handleSelectEra(idx)}
                  className={`relative flex-1 sm:flex-initial px-3 sm:px-6 py-2.5 rounded-full font-label text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer ${
                    isSelected
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="timeline-active-pill"
                      className="absolute inset-0 rounded-full bg-light-primary"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="relative z-10 hidden sm:inline tabular-nums">{era.tabLabel}</span>
                  <span className="relative z-10 sm:hidden tabular-nums">{era.mobileTabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Era Content Panel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEra.id}
            role="tabpanel"
            id={`panel-${currentEra.id}`}
            aria-labelledby={`tab-${currentEra.id}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Primary Era Card */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch p-5 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              {/* Media Column */}
              <div className="lg:col-span-5 relative overflow-hidden rounded-xl bg-light-primary h-64 sm:h-72 lg:h-auto lg:min-h-[320px] group">
                {!failedImages[currentEra.id] ? (
                  <img
                    src={currentEra.imageUrl}
                    alt={currentEra.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [currentEra.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#002819] via-[#06402B] to-[#0E6B47] text-golden-sand">
                    <TreeOfLifeSvg variant="mini" size={64} />
                    <span className="font-headline text-lg font-bold text-white">
                      {currentEra.title}
                    </span>
                    <span className="font-mono text-xs tabular-nums">
                      {currentEra.yearHijri} / {currentEra.yearGregorian}
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white flex items-center justify-between text-xs font-mono tabular-nums">
                  <span>{currentEra.location}</span>
                  <span>
                    {currentEra.yearHijri} · {currentEra.yearGregorian}
                  </span>
                </div>
              </div>

              {/* Editorial Content Column */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-light-secondary font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {currentEra.yearHijri} / {currentEra.yearGregorian}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 font-label">
                      <MapPin className="w-4 h-4" />
                      {currentEra.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 font-label">
                      <User className="w-4 h-4" />
                      {currentEra.leader}
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
                    {currentEra.title}
                  </h3>

                  <p className="font-body text-base sm:text-lg leading-relaxed text-light-on-surface-variant max-w-prose">
                    {currentEra.description}
                  </p>
                </div>

                {/* Key Historical Achievements */}
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-light-outline-variant">
                  {currentEra.highlights.map((item, hIdx) => (
                    <motion.li
                      key={item}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 'some' }}
                      transition={{
                        duration: 0.4,
                        delay: prefersReducedMotion ? 0 : hIdx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-2 p-3 rounded-xl bg-light-surface-container-low text-xs sm:text-sm text-light-on-surface"
                    >
                      <CheckCircle2 className="w-4 h-4 text-saudi-green shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Interactive Sub-Milestones Strip within Selected Era */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentEra.milestones.map((milestone, mIdx) => {
                const isSelected = milestone.id === activeMilestone.id;
                return (
                  <motion.button
                    key={milestone.id}
                    type="button"
                    onClick={() => setActiveMilestoneId(milestone.id)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 'some' }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : mIdx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                    className={`text-right flex flex-col justify-between gap-2 p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-golden-sand shadow-md'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-golden-sand/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums ${
                          isSelected ? 'text-golden-sand' : 'text-light-secondary'
                        }`}
                      >
                        {milestone.yearHijri} · {milestone.yearGregorian}
                      </span>
                      <Landmark
                        className={`w-4 h-4 ${
                          isSelected ? 'text-golden-sand' : 'text-light-outline'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h4 className="font-headline text-base sm:text-lg font-bold">
                        {milestone.title}
                      </h4>
                      <p
                        className={`font-label text-xs ${
                          isSelected ? 'text-light-on-primary-container' : 'text-light-secondary'
                        }`}
                      >
                        {milestone.subtitle}
                      </p>
                    </div>

                    <p
                      className={`font-body text-xs sm:text-sm leading-relaxed ${
                        isSelected ? 'text-light-surface-dim' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Historical Sources for Selected Era */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 rounded-xl bg-light-surface-container border border-light-outline-variant text-xs"
            >
              <span className="font-label font-bold text-light-primary">المصدر التاريخي:</span>
              {getReferencesByIds(currentEra.referenceIds).map((ref) => (
                <a
                  key={ref.id}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label font-bold text-light-secondary hover:text-light-primary underline underline-offset-4"
                >
                  <span>{ref.title}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
