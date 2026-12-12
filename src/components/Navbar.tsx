import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { AppLink, assetUrl, useRouter, type AppRoute } from '../router';

const NAV_LINKS: { to: AppRoute; label: string }[] = [
  { to: '/', label: 'الرئيسية' },
  { to: '/history', label: 'حكاية التأسيس' },
  { to: '/heritage', label: 'تراث المملكة' },
  { to: '/experience', label: 'عِش الماضي' },
  { to: '/quiz', label: 'الاختبار' },
  { to: '/studio', label: 'استوديو التصميم' },
  { to: '/challenge', label: 'تحدي الأصدقاء' },
  { to: '/gallery', label: 'مكتبة التراث' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { route } = useRouter();
  const { prefersReducedMotion } = useMotionConfig();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 bg-light-primary text-light-on-primary border-b border-golden-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Brand Seal & Wordmark */}
        <AppLink
          to="/"
          onAfterNavigate={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand rounded-md py-1"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF9EE] border border-golden-sand p-0.5 shrink-0 overflow-hidden">
            <img
              src={assetUrl('assets/aistudio/1797096082082_84e4017b.png')}
              alt="شعار يوم التأسيس السعودي"
              className="w-full h-full object-contain rounded-full"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-base sm:text-lg font-bold text-light-on-primary leading-tight">
              يوم بدينا
            </span>
            <span className="font-mono text-[11px] text-golden-sand tabular-nums hidden sm:block">
              1139هـ — 1727م
            </span>
          </div>
        </AppLink>

        {/* Zone 2: Desktop 8-Page Navigation */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = route === link.to;
            return (
              <AppLink
                key={link.to}
                to={link.to}
                className={`relative py-1.5 font-label text-[13px] xl:text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand rounded-sm ${
                  isActive ? 'text-golden-sand' : 'text-light-on-primary hover:text-golden-sand'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-golden-sand rounded-full"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Mobile Hamburger */}
        <div className="flex items-center gap-2.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary border border-golden-sand transition-colors duration-150 hover:bg-saudi-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Bidirectional Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX: prefersReducedMotion ? 0 : smoothProgress,
          transformOrigin: 'right',
        }}
        className="h-[2px] w-full bg-gradient-to-l from-golden-sand via-[#FDD589] to-saudi-green"
        aria-hidden="true"
      />

      {/* Responsive Mobile Navigation Drawer (2-Column Grid matching Stitch Mobile) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-drawer"
            aria-label="التنقل على الجوال"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="lg:hidden bg-light-primary-container border-t border-golden-sand/70 px-4 py-4 max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = route === link.to;
                return (
                  <AppLink
                    key={link.to}
                    to={link.to}
                    onAfterNavigate={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg font-label text-sm font-bold transition-colors duration-150 ${
                      isActive
                        ? 'bg-light-primary text-golden-sand border border-golden-sand/60'
                        : 'text-light-on-primary bg-light-primary/35 hover:bg-light-primary/70'
                    }`}
                  >
                    <span>{link.label}</span>
                  </AppLink>
                );
              })}
            </div>
            <div className="pt-3 mt-3 border-t border-golden-sand/30 flex items-center justify-between gap-2">
              <AppLink
                to="/sources"
                onAfterNavigate={() => setMobileOpen(false)}
                className="font-label text-xs font-bold text-golden-sand underline underline-offset-4"
              >
                المصادر والمراجع المعتمدة
              </AppLink>
              <span className="font-mono text-xs text-light-on-primary-container tabular-nums">
                1139هـ — 1727م
              </span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
