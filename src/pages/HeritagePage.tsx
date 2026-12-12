import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Castle, Hammer, Music, Shirt, Utensils } from 'lucide-react';
import { REGIONS_DATA, REGION_ORDER, type RegionId } from '../data/regionsData';
import { HeritageArtwork } from '../components/HeritageArtwork';
import { PillarMotifPattern } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';
import { useMotionConfig } from '../hooks/useMotionConfig';

export default function HeritagePage() {
  const [selectedId, setSelectedId] = useState<RegionId>('central');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const { prefersReducedMotion } = useMotionConfig();

  const region = REGIONS_DATA[selectedId];

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-turquoise text-light-on-turquoise py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="diamonds" accentHex="#7CE8E1" opacityClass="opacity-35" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              خريطة التنوع الثقافي
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              اكتشف تراث مناطق المملكة
            </h1>
          </div>
          <p className="font-body text-sm sm:text-base max-w-md opacity-95 leading-relaxed">
            تقسيم ثقافي مبسّط عبر 5 أقاليم جغرافية (من أصل 13 منطقة إدارية في المملكة) لاستعراض الأزياء التقليدية والمأكولات الشعبية والحرف والعمارة والفنون الأدائية.
          </p>
        </div>
      </section>

      {/* Main Map & Details Grid */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Interactive Map Panel (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-light-primary-container text-light-on-primary border-2 border-golden-sand shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-golden-sand">
              اختر المنطقة
            </h2>
            <span className="font-mono text-xs text-light-on-primary-container">5 أقاليم ثقافية</span>
          </div>

          <svg
            viewBox="0 0 400 340"
            className="w-full h-auto select-none"
            role="img"
            aria-label="خريطة تفاعلية مبسطة لأقاليم المملكة العربية السعودية التراثية"
          >
            {/* Stylized Arabian Peninsula Silhouette */}
            <path
              d="M90,50 L210,35 L300,85 L345,165 L320,255 L220,295 L135,310 L95,245 L55,155 Z"
              fill="#002819"
              stroke="#C8A45D"
              strokeWidth="2.5"
            />
            {/* Decorative Trade Routes */}
            <path
              d="M155,80 L205,160 L295,155 M205,160 L110,175 M205,160 L155,260"
              stroke="#C8A45D"
              strokeOpacity="0.28"
              strokeDasharray="4 4"
              strokeWidth="1.5"
              fill="none"
            />

            {REGION_ORDER.map((id) => {
              const r = REGIONS_DATA[id];
              const active = id === selectedId;
              const { cx, cy, r: radius } = r.pinCoords;
              return (
                <g
                  key={id}
                  role="button"
                  tabIndex={0}
                  aria-label={`استعراض تراث ${r.name}`}
                  aria-pressed={active}
                  onClick={() => setSelectedId(id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {active && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius + 7}
                      fill="none"
                      stroke="#FDD589"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={active ? radius + 2 : radius}
                    fill={r.pinHex}
                    stroke="#FFF9EE"
                    strokeWidth={active ? 3 : 2}
                  />
                  <text
                    x={cx}
                    y={cy + 4}
                    textAnchor="middle"
                    fill={id === 'central' ? '#002819' : '#FFFFFF'}
                    fontSize={active ? 12 : 11}
                    fontWeight="bold"
                    fontFamily="Tajawal, sans-serif"
                  >
                    {r.shortName}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Region Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {REGION_ORDER.map((id) => {
              const r = REGIONS_DATA[id];
              const active = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? `${r.bgClass} ${r.textClass} border-2 border-golden-sand shadow-md`
                      : 'bg-light-primary text-light-on-primary border border-golden-sand/50 hover:border-golden-sand'
                  }`}
                >
                  {r.shortName}
                </button>
              );
            })}
          </div>

          <p className="font-body text-xs text-light-surface-dim/90 leading-relaxed pt-1 border-t border-golden-sand/25">
            ملحوظة: الخريطة تجمع المناطق في 5 أقاليم ثقافية مبسطة لتسهيل العرض، فيما تنقسم المملكة إدارياً إلى 13 منطقة.
          </p>
        </div>

        {/* Region Details (7 cols) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={region.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6"
          >
            {/* Header Summary Card with Coordinated Heritage Strip */}
            <div className="rounded-2xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col">
              <div
                className={`relative overflow-hidden px-5 py-2.5 flex items-center justify-between ${region.bgClass} ${region.textClass}`}
              >
                <PillarMotifPattern
                  type={region.patternType}
                  accentHex={region.accentHex}
                  opacityClass="opacity-35"
                />
                <span className="relative z-10 font-label text-xs font-bold">
                  {region.tagline}
                </span>
                <span className="relative z-10 font-mono text-xs opacity-90">
                  {region.shortName}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                <div className="w-full sm:w-52 h-44 sm:h-40 rounded-xl overflow-hidden border border-golden-sand/50 shrink-0 bg-light-primary-container">
                  {region.imageUrl && !imgFailed[region.id] ? (
                    <img
                      src={region.imageUrl}
                      alt={region.imageAlt}
                      onError={() =>
                        setImgFailed((prev) => ({ ...prev, [region.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <HeritageArtwork
                      kind={region.artworkKind || 'hejaz-rawashin'}
                      title={region.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-2 flex-1">
                  <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
                    {region.name}
                  </h2>
                  <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                    {region.description}
                  </p>
                  <div className="pt-1">
                    <SourcePopover referenceIds={region.referenceIds} />
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Authentic Category Cards (Folk Arts separated from Architecture) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <article className="p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <Shirt className="w-5 h-5 text-light-secondary" />
                  <h3 className="font-headline text-lg font-bold">الأزياء التقليدية</h3>
                </div>
                <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                  {region.attire}
                </p>
              </article>

              <article className="p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <Utensils className="w-5 h-5 text-light-secondary" />
                  <h3 className="font-headline text-lg font-bold">الأكلات الشعبية</h3>
                </div>
                <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                  {region.food}
                </p>
              </article>

              <article className="p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <Hammer className="w-5 h-5 text-light-secondary" />
                  <h3 className="font-headline text-lg font-bold">الحرف اليدوية</h3>
                </div>
                <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                  {region.craft}
                </p>
              </article>

              <article className="p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <Castle className="w-5 h-5 text-light-secondary" />
                  <h3 className="font-headline text-lg font-bold">العمارة التراثية</h3>
                </div>
                <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                  {region.architecture}
                </p>
              </article>

              <article className="sm:col-span-2 p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-2">
                <div className="flex items-center gap-2 text-light-primary">
                  <Music className="w-5 h-5 text-light-secondary" />
                  <h3 className="font-headline text-lg font-bold">الفنون الشعبية والأدائية</h3>
                </div>
                <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                  {region.folkArts}
                </p>
              </article>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
