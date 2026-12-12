import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { TreeOfLifeSvg } from './TreeOfLifeSvg';
import { NajdiShurfatBorder, SaduWeaveBand } from './NajdiPatterns';

interface IntroSequenceProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroSequence({ visible, onComplete }: IntroSequenceProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#002819] text-white overflow-y-auto overflow-x-hidden px-4 pt-16 pb-12"
          role="dialog"
          aria-modal="true"
          aria-label="المشهد الافتتاحي ليوم التأسيس السعودي"
        >
          {/* Ambient golden glow blooming softly behind the tree */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.65, scale: 1.1 }}
            transition={{ duration: 1.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-[300px] sm:w-[480px] h-[300px] sm:h-[480px] rounded-full blur-3xl pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(200,164,93,0.32) 0%, rgba(14,107,71,0.18) 55%, transparent 75%)',
            }}
          />

          {/* Top & Bottom Najdi Geometric Borders fading in */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="absolute top-0 inset-x-0 pointer-events-none"
          >
            <NajdiShurfatBorder />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.55, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute bottom-4 sm:bottom-6 inset-x-0 pointer-events-none"
          >
            <SaduWeaveBand />
          </motion.div>

          {/* Skip Button */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            onClick={onComplete}
            className="absolute top-4 left-4 sm:top-7 sm:left-10 z-20 inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 rounded-full border border-golden-sand/60 bg-[#06402B]/90 text-golden-sand text-xs sm:text-sm font-bold hover:bg-golden-sand hover:text-[#002819] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer whitespace-nowrap"
          >
            <span>تخطي المقدمة</span>
            <ArrowLeft className="w-4 h-4" />
          </motion.button>

          {/* Centerpiece: Drawing Tree of Life + Title */}
          <div className="relative z-10 flex flex-col items-center text-center px-2 sm:px-6 gap-4 sm:gap-6 my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="p-4 sm:p-7 rounded-2xl bg-[#06402B]/90 border-2 border-golden-sand shadow-2xl"
            >
              <TreeOfLifeSvg
                size={184}
                animateDraw
                className="w-[132px] h-[132px] sm:w-[184px] sm:h-[184px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-1.5 sm:gap-2"
            >
              <span className="font-mono text-xs sm:text-sm text-golden-sand tracking-wide tabular-nums">
                1139هـ — 1727م · يوم بدينا
              </span>
              <h2 className="font-display text-2xl sm:text-5xl font-bold text-white text-balance">
                يوم التأسيس السعودي
              </h2>
              <p className="font-body text-sm sm:text-lg text-light-surface-dim max-w-md">
                جذورٌ راسخة منذ ثلاثة قرون من العزة والأصالة
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
