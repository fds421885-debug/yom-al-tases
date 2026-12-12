import { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, ExternalLink } from 'lucide-react';
import {
  HISTORICAL_REFERENCES,
  type ReferenceSectionTag,
} from '../data/references';
import { useMotionConfig } from '../hooks/useMotionConfig';

const SECTION_FILTERS: Array<'الكل' | ReferenceSectionTag> = [
  'الكل',
  'يوم التأسيس والأمر الملكي',
  'الدولة السعودية الأولى',
  'الدولة السعودية الثانية',
  'الدولة الثالثة وتوحيد المملكة',
  'الركائز والتراث الثقافي',
  'الشعار والأزياء والحرف',
];

export function ReferencesSection() {
  const [activeFilter, setActiveFilter] = useState<'الكل' | ReferenceSectionTag>('الكل');
  const { prefersReducedMotion } = useMotionConfig();

  const filteredRefs =
    activeFilter === 'الكل'
      ? HISTORICAL_REFERENCES
      : HISTORICAL_REFERENCES.filter((ref) => ref.relatedSections.includes(activeFilter));

  return (
    <section
      id="references"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-8 sm:mb-10"
        >
          <div className="flex flex-col gap-2 max-w-prose">
            <span className="font-label text-xs sm:text-sm font-bold text-light-secondary">
              التوثيق العلمي · {HISTORICAL_REFERENCES.length} مرجعاً موثقاً
            </span>
            <h2 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold text-light-primary text-balance">
              المصادر والمراجع التاريخية
            </h2>
          </div>

          <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-md text-pretty">
            جميع التواريخ والأحداث والمعلومات التراثية في هذا الموقع مستندة إلى نصوص ووثائق وموسوعات رسمية سعودية ودولية.
          </p>
        </motion.div>

        {/* Section Filter Buttons */}
        <motion.div
          role="group"
          aria-label="تصفية المراجع حسب القسم"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {SECTION_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <motion.button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className={`px-4 py-2 rounded-full font-label text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary border border-golden-sand'
                    : 'bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant hover:text-light-primary hover:border-golden-sand/70'
                }`}
              >
                {filter}
              </motion.button>
            );
          })}
        </motion.div>

        {/* References Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {filteredRefs.map((ref, idx) => (
            <motion.article
              key={ref.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="flex flex-col justify-between gap-4 p-5 sm:p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-golden-sand transition-colors duration-150 shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-light-secondary">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{ref.organization}</span>
                  </span>
                </div>

                <h3 className="font-headline text-lg font-bold text-light-primary leading-snug">
                  {ref.title}
                </h3>

                <p className="font-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                  {ref.supports}
                </p>
              </div>

              <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                <span className="font-label text-xs text-light-outline truncate">
                  {ref.relatedSections.slice(0, 2).join(' · ')}
                </span>

                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container hover:bg-light-primary text-light-primary hover:text-light-on-primary font-label text-xs font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand whitespace-nowrap"
                >
                  <span>عرض المصدر</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
