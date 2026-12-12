import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { TreeOfLifeSvg } from './TreeOfLifeSvg';
import { NajdiShurfatBorder } from './NajdiPatterns';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { AppLink } from '../router';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const { prefersReducedMotion } = useMotionConfig();

  return (
    <footer className="relative bg-light-primary text-light-on-primary border-t-2 border-golden-sand overflow-hidden">
      <div className="opacity-45">
        <NajdiShurfatBorder />
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <TreeOfLifeSvg variant="mini" size={48} />
          <div className="flex flex-col gap-1">
            <span className="font-headline text-xl font-bold text-golden-sand">
              يوم التأسيس السعودي
            </span>
            <p className="font-body text-sm sm:text-base text-light-surface-dim max-w-prose">
              ثلاثة قرون من العزة والأصالة والوحدة — من الدرعية إلى كل أرجاء المملكة.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <AppLink
            to="/sources"
            className="text-xs sm:text-sm font-label font-bold text-light-surface-dim hover:text-golden-sand underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            المصادر والمراجع
          </AppLink>

          <motion.button
            type="button"
            onClick={onReplayIntro}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-golden-sand/50 bg-light-primary-container text-golden-sand text-xs sm:text-sm font-label font-bold hover:bg-golden-sand hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة المشهد الافتتاحي</span>
          </motion.button>

          <span className="font-mono text-sm text-golden-sand tabular-nums">
            1139هـ — 1727م
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
