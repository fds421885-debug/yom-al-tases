import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownLeft, Compass } from 'lucide-react';
import { HeritageStageBackground } from './HeritageStageBackground';
import { TreeOfLifeSvg } from './TreeOfLifeSvg';
import { useMotionConfig } from '../hooks/useMotionConfig';

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const { shouldAnimateAmbient, prefersReducedMotion } = useMotionConfig();
  const { scrollY } = useScroll();
  const treeParallaxY = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : -24]);

  const ease = [0.22, 1, 0.36, 1] as const;
  const hiddenUp = prefersReducedMotion ? undefined : { opacity: 0, y: 20 };
  const hiddenScale = prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92, y: 16 };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-light-primary text-light-on-primary py-10 sm:py-16 lg:py-20 min-h-[calc(100dvh-68px)] flex items-center"
    >
      {/* 5-Layer Living Heritage Stage Background */}
      <HeritageStageBackground />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        {/* Right Column (RTL Start): Editorial Headline & CTAs */}
        <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-right gap-5 sm:gap-6">
          <motion.p
            initial={hiddenUp}
            whileInView={introDone ? { opacity: 1, y: 0 } : hiddenUp}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.05, ease }}
            className="font-mono text-sm sm:text-base text-golden-sand tracking-wide tabular-nums"
          >
            1139هـ / 1727م · الدرعية · يوم بدينا
          </motion.p>

          <motion.h1
            initial={hiddenUp}
            whileInView={introDone ? { opacity: 1, y: 0 } : hiddenUp}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="font-display text-[32px] leading-[42px] sm:text-[42px] sm:leading-[52px] lg:text-[48px] lg:leading-[58px] font-bold text-light-on-primary text-balance max-w-2xl"
          >
            جذورٌ راسخة منذ ثلاثة قرون من العزة والأصالة
          </motion.h1>

          <motion.p
            initial={hiddenUp}
            whileInView={introDone ? { opacity: 1, y: 0 } : hiddenUp}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.2, ease }}
            className="font-body text-base sm:text-lg leading-relaxed text-light-surface-dim max-w-prose text-pretty"
          >
            من قلب الدرعية انطلقت مسيرة الوحدة والاستقرار على يد الإمام محمد بن سعود، لتزهر ثقافة سعودية متجددة تجمع بين عراقة التراث السعودي ودفء الضيافة وطموح المستقبل.
          </motion.p>

          <motion.div
            initial={hiddenUp}
            whileInView={introDone ? { opacity: 1, y: 0 } : hiddenUp}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 sm:gap-4 pt-2"
          >
            <motion.a
              href="#timeline"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm sm:text-base font-bold whitespace-nowrap transition-colors duration-150 hover:bg-golden-sand hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand"
            >
              <span>استكشف المسيرة التاريخية</span>
              <ArrowDownLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href="#pillars"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-golden-sand font-label text-sm sm:text-base font-bold whitespace-nowrap transition-colors duration-150 hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand"
            >
              <Compass className="w-4 h-4 text-light-secondary transition-transform duration-300 group-hover:rotate-45" />
              <span>اكتشف ركائز الهوية</span>
            </motion.a>
          </motion.div>

          {/* Historical Anchors Strip (Unboxed Editorial Metrics) */}
          <motion.dl
            initial={hiddenUp}
            whileInView={introDone ? { opacity: 1, y: 0 } : hiddenUp}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.36, ease }}
            className="grid grid-cols-3 gap-3 sm:gap-10 pt-5 mt-2 border-t border-golden-sand/30 w-full max-w-lg text-center lg:text-right"
          >
            <div>
              <dt className="font-label text-xs text-light-on-primary-container">بداية التأسيس</dt>
              <dd className="font-mono text-base sm:text-lg font-medium text-golden-sand tabular-nums mt-0.5">
                1727م
              </dd>
            </div>
            <div>
              <dt className="font-label text-xs text-light-on-primary-container">امتداد الإرث</dt>
              <dd className="font-mono text-base sm:text-lg font-medium text-golden-sand tabular-nums mt-0.5">
                3 قرون
              </dd>
            </div>
            <div>
              <dt className="font-label text-xs text-light-on-primary-container">ركائز الهوية</dt>
              <dd className="font-mono text-base sm:text-lg font-medium text-golden-sand tabular-nums mt-0.5">
                6 قيم أصيلة
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Left Column (RTL End): Central Tree of Life Heritage Panel */}
        <motion.div
          style={{ y: treeParallaxY }}
          initial={hiddenScale}
          whileInView={introDone ? { opacity: 1, scale: 1, y: 0 } : hiddenScale}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.75, delay: 0.16, ease }}
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
        >
          <div
            className={`relative overflow-hidden p-6 sm:p-8 rounded-2xl bg-light-primary-container/95 border-2 border-golden-sand shadow-2xl flex flex-col items-center gap-4 ${
              shouldAnimateAmbient ? 'animate-tree-float' : ''
            }`}
          >
            {shouldAnimateAmbient && (
              <div
                className="animate-golden-sweep pointer-events-none absolute -inset-y-10 w-24 bg-gradient-to-r from-transparent via-golden-sand/25 to-transparent"
                aria-hidden="true"
              />
            )}

            <div className="relative z-10">
              <TreeOfLifeSvg
                size={236}
                animateDraw={introDone}
                className="w-[172px] h-[172px] sm:w-[236px] sm:h-[236px]"
              />
            </div>

            <div className="relative z-10 flex items-center gap-3 text-xs sm:text-sm font-label text-golden-sand">
              <span>لوحة شجرة الحياة · زخارف نجدية</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">1139هـ</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
