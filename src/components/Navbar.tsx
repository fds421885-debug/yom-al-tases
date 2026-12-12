import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useMotionConfig } from '../hooks/useMotionConfig';

const NAV_LINKS = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#pillars', label: 'ركائز الهوية' },
  { href: '#timeline', label: 'المسيرة التاريخية' },
  { href: '#craft', label: 'الاختبار الثقافي' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');
  const { prefersReducedMotion } = useMotionConfig();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.querySelector(item.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => {
      if (sec) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-primary text-light-on-primary border-b border-golden-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <motion.a
          href="#hero"
          onClick={() => handleNavClick('#hero')}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand rounded-md py-1"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF9EE] border border-golden-sand p-0.5 shrink-0 overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/aistudio/1797096082082_84e4017b.png`}
              alt="شعار يوم التأسيس السعودي"
              className="w-full h-full object-contain rounded-full"
            />
          </span>
          <span className="font-headline text-base sm:text-xl font-bold text-light-on-primary">
            يوم التأسيس السعودي
          </span>
        </motion.a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-1.5 font-label text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand rounded-sm ${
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
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA (Desktop) + Hamburger (Mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#timeline"
            onClick={() => handleNavClick('#timeline')}
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-golden-sand hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand"
          >
            استكشف المسيرة
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary-container text-light-on-primary border border-golden-sand transition-colors duration-150 hover:bg-saudi-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Bidirectional Scroll Reading Progress Line */}
      <motion.div
        style={{
          scaleX: prefersReducedMotion ? 0 : smoothProgress,
          transformOrigin: 'right',
        }}
        className="h-[2px] w-full bg-gradient-to-l from-golden-sand via-[#FDD589] to-saudi-green"
        aria-hidden="true"
      />

      {/* Smooth Mobile Navigation Drawer */}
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
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeHash === link.href;
                return (
                  <motion.li
                    key={link.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`flex items-center justify-between py-3 px-4 rounded-lg font-label text-sm font-bold transition-colors duration-150 ${
                        isActive
                          ? 'bg-light-primary text-golden-sand border border-golden-sand/50'
                          : 'text-light-on-primary hover:bg-light-primary/60'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-golden-sand/80 tabular-nums">
                        {link.href === '#hero' ? '1727م' : ''}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
              <li className="sm:hidden pt-2 mt-1 border-t border-golden-sand/30">
                <a
                  href="#timeline"
                  onClick={() => handleNavClick('#timeline')}
                  className="flex items-center justify-center w-full py-3 px-4 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm font-bold transition-colors duration-150 hover:bg-golden-sand hover:text-light-primary"
                >
                  استكشف المسيرة
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
