import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  Clock,
  Images,
  Landmark,
  Map,
  Palette,
  Trophy,
} from 'lucide-react';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { AppLink, type AppRoute } from '../router';
import { PillarMotifPattern, type HeritagePatternType } from './NajdiPatterns';

interface PortalItem {
  to: AppRoute;
  title: string;
  subtitle: string;
  cta: string;
  icon: typeof Clock;
  bgClass: string;
  textClass: string;
  patternType: HeritagePatternType;
  accentHex: string;
}

const PORTAL_ITEMS: PortalItem[] = [
  {
    to: '/history',
    title: 'حكاية التأسيس عبر 4 محطات',
    subtitle: 'من الدرعية 1727م والرياض 1824م واسترداد 1902م حتى توحيد المملكة 1932م.',
    cta: 'افتح الخط الزمني',
    icon: Clock,
    bgClass: 'bg-light-primary-container',
    textClass: 'text-light-on-primary',
    patternType: 'royal-emerald',
    accentHex: '#C8A45D',
  },
  {
    to: '/heritage',
    title: 'خريطة تراث مناطق المملكة',
    subtitle: 'استكشف الأزياء التقليدية والمأكولات والحرف والعمارة والفنون عبر خمسة أقاليم ثقافية سعودية.',
    cta: 'استكشف المناطق',
    icon: Map,
    bgClass: 'bg-light-turquoise',
    textClass: 'text-light-on-turquoise',
    patternType: 'diamonds',
    accentHex: '#7CE8E1',
  },
  {
    to: '/experience',
    title: 'عِش يومًا من الماضي السعودي',
    subtitle: 'تجول داخل مشهد تفاعلي للقرية النجدية القديمة واكتشف السوق والمجلس والضيافة.',
    cta: 'ابدأ الجولة',
    icon: Landmark,
    bgClass: 'bg-light-terracotta',
    textClass: 'text-light-on-terracotta',
    patternType: 'arches',
    accentHex: '#F6A593',
  },
  {
    to: '/quiz',
    title: 'الاختبار الثقافي والشهادة',
    subtitle: 'اختبر معلوماتك في تاريخ وتراث المملكة مع مؤقت اختياري وشهادة إنجاز قابلة للتنزيل.',
    cta: 'ابدأ الاختبار',
    icon: Award,
    bgClass: 'bg-light-lavender',
    textClass: 'text-light-on-lavender',
    patternType: 'chevrons',
    accentHex: '#DCD5FA',
  },
  {
    to: '/studio',
    title: 'استوديو تصميم بطاقة التأسيس',
    subtitle: 'صمّم بطاقة تهنئة باسمك وزخارف نجدية وحمّلها مباشرة بدقة عالية PNG.',
    cta: 'صمّم بطاقتك',
    icon: Palette,
    bgClass: 'bg-light-mustard',
    textClass: 'text-light-on-mustard',
    patternType: 'sunburst',
    accentHex: '#EBCE7B',
  },
  {
    to: '/challenge',
    title: 'تحدي الأصدقاء التفاعلي',
    subtitle: 'اختر مسار التحدي، أنشئ رابط تحدٍ خاصًا، وشارك أصدقاءك لمقارنة النتائج.',
    cta: 'أنشئ تحديًا',
    icon: Trophy,
    bgClass: 'bg-light-burgundy',
    textClass: 'text-light-on-burgundy',
    patternType: 'peaks',
    accentHex: '#F48FB1',
  },
  {
    to: '/gallery',
    title: 'مكتبة التراث السعودي',
    subtitle: 'أرشيف بصري مصنّف للعمارة والأزياء والسدو والضيافة مع مصادر موثّقة.',
    cta: 'تصفح المكتبة',
    icon: Images,
    bgClass: 'bg-light-lime',
    textClass: 'text-light-on-lime',
    patternType: 'palms',
    accentHex: '#B9E87C',
  },
];

export function PortalCardsSection() {
  const { prefersReducedMotion } = useMotionConfig();

  return (
    <section className="bg-light-surface-container-low border-t border-light-outline-variant py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold text-light-secondary">
              أقسام المنصة التفاعلية · 7 تجارب متكاملة
            </span>
            <h2 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold text-light-primary">
              بوابة «يوم بدينا» التفاعلية
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-md">
            انتقل مباشرة إلى أي تجربة تفاعلية من رحلتنا التاريخية والثقافية، وصمّم بطاقتك أو تحدَّ أصدقاءك.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PORTAL_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.to}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={idx === PORTAL_ITEMS.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <AppLink
                  to={item.to}
                  className={`group relative overflow-hidden h-full flex flex-col justify-between gap-5 p-6 sm:p-7 rounded-2xl border border-golden-sand/60 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1 ${item.bgClass} ${item.textClass}`}
                >
                  <PillarMotifPattern
                    type={item.patternType}
                    accentHex={item.accentHex}
                    opacityClass="opacity-38"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/30 via-black/10 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-xl font-bold leading-snug">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base opacity-95 leading-relaxed max-w-2xl">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/15 border border-white/25 shrink-0 transition-transform duration-200 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between text-xs sm:text-sm font-label font-bold">
                    <span>{item.cta}</span>
                    <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
                  </div>
                </AppLink>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
