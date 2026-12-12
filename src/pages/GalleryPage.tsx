import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/galleryData';
import { HeritageArtwork } from '../components/HeritageArtwork';
import { PillarMotifPattern } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-lime text-light-on-lime py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="palms" accentHex="#B9E87C" opacityClass="opacity-38" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              أرشيف بصري موثّق
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              مكتبة التراث السعودي
            </h1>
          </div>
          <p className="font-body text-sm sm:text-base max-w-md opacity-95 leading-relaxed">
            معرض منظم للعمارة النجدية والحجازية، الأزياء التقليدية، نسيج السدو، وأدوات الضيافة الأصيلة.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 flex flex-col gap-8">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                aria-pressed={active}
                className={`px-5 py-2 rounded-full font-label text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-light-lime text-light-on-lime border-2 border-golden-sand shadow-sm'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:shadow-xl transition-shadow"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`relative w-full h-56 overflow-hidden ${item.imageBgClass || 'bg-light-primary-container'} text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand`}
                aria-label={`تكبير وعرض ${item.title}`}
              >
                {item.imageUrl && !imgFailed[item.id] ? (
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`w-full h-full ${item.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'} transition-transform duration-300 group-hover:scale-105`}
                  />
                ) : (
                  <HeritageArtwork
                    kind={item.artworkKind || 'sadu-dallah'}
                    title={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-label">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>معاينة</span>
                </span>
              </button>

              <div className="p-5 sm:p-6 flex flex-col gap-2.5 flex-1 justify-between">
                <div>
                  <span className="font-label text-xs font-bold text-light-secondary">
                    {item.categoryLabel}
                  </span>
                  <h2 className="font-headline text-lg sm:text-xl font-bold text-light-primary mt-1">
                    {item.title}
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-variant mt-1.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 mt-1 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <span className="font-label text-xs text-light-on-surface-variant truncate">
                    {item.attribution}
                  </span>
                  <SourcePopover referenceIds={item.referenceIds} label="المصدر" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {selectedItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#002819]/85 overscroll-contain"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-light-primary text-light-on-primary border-b border-golden-sand shrink-0">
              <div className="min-w-0">
                <span className="font-label text-xs text-golden-sand">
                  {selectedItem.categoryLabel}
                </span>
                <h3 className="font-headline text-base sm:text-lg font-bold truncate">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="إغلاق المعاينة"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 flex flex-col gap-4">
              <div
                className={`w-full h-64 sm:h-96 rounded-xl overflow-hidden ${selectedItem.imageBgClass || 'bg-light-primary-container'} border border-golden-sand/50`}
              >
                {selectedItem.imageUrl && !imgFailed[selectedItem.id] ? (
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.imageAlt}
                    className={`w-full h-full ${selectedItem.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'}`}
                  />
                ) : (
                  <HeritageArtwork
                    kind={selectedItem.artworkKind || 'sadu-dallah'}
                    title={selectedItem.imageAlt}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              <p className="font-body text-sm sm:text-base text-light-on-surface leading-relaxed">
                {selectedItem.summary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-label text-xs text-light-secondary">
                  {selectedItem.attribution}
                </span>
                <SourcePopover referenceIds={selectedItem.referenceIds} label="اعرف المصدر" />
              </div>
            </div>

            <div className="shrink-0 flex items-center justify-between gap-3 px-5 py-3 border-t border-light-outline-variant bg-light-surface-container-low">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-surface-container hover:bg-light-surface-container-high text-light-primary font-label text-xs sm:text-sm font-bold cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>السابق</span>
              </button>

              <span className="font-mono text-xs text-light-secondary tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>التالي</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
