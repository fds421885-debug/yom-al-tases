import { useState } from 'react';
import { Check, Download, Share2 } from 'lucide-react';
import { TreeOfLifeSvg } from '../components/TreeOfLifeSvg';
import { PillarMotifPattern, type HeritagePatternType } from '../components/NajdiPatterns';
import {
  STUDIO_THEMES,
  renderGreetingCardCanvas,
  triggerBlobDownload,
} from '../utils/canvasExport';
import { SITE_ORIGIN } from '../router';

const THEME_PATTERNS: Record<string, HeritagePatternType> = {
  emerald: 'palms',
  turquoise: 'diamonds',
  lavender: 'chevrons',
  terracotta: 'arches',
  burgundy: 'peaks',
  mustard: 'sunburst',
};

const CURATED_PHRASES = [
  'يوم بدينا.. ثلاثة قرون من العزة والأصالة',
  'دام عزّك يا وطن المجد والتاريخ',
  'من الدرعية انطلقت الحكاية.. كل عام والوطن بخير',
  'جذورٌ راسخة منذ 1727م وطموحٌ يعانق السماء',
];

export default function StudioPage() {
  const [name, setName] = useState('عبدالله بن محمد');
  const [selectedPhrase, setSelectedPhrase] = useState(CURATED_PHRASES[0]);
  const [useCustomPhrase, setUseCustomPhrase] = useState(false);
  const [customPhrase, setCustomPhrase] = useState('');
  const [themeId, setThemeId] = useState(STUDIO_THEMES[0].id);
  const [showNajdiFrame, setShowNajdiFrame] = useState(true);
  const [busy, setBusy] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeTheme =
    STUDIO_THEMES.find((t) => t.id === themeId) || STUDIO_THEMES[0];
  const finalPhrase =
    useCustomPhrase && customPhrase.trim() ? customPhrase.trim() : selectedPhrase;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleDownload = async () => {
    try {
      setBusy(true);
      const blob = await renderGreetingCardCanvas({
        name,
        phrase: finalPhrase,
        theme: activeTheme,
        showNajdiFrame,
      });
      triggerBlobDownload(blob, 'founding-day-card-1727.png');
      showToast('تم حفظ بطاقتك التراثية بصيغة PNG عالية الدقة!');
    } catch {
      showToast('تعذّر تصدير الصورة في هذا المتصفح، جرّب مجدداً.');
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    try {
      setBusy(true);
      const blob = await renderGreetingCardCanvas({
        name,
        phrase: finalPhrase,
        theme: activeTheme,
        showNajdiFrame,
      });
      const file = new File([blob], 'founding-day-card.png', { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };

      if (nav.share && nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({
          title: 'بطاقة يوم التأسيس السعودي — يوم بدينا',
          text: `${finalPhrase} — باسم: ${name || 'اسمك الكريم'}`,
          files: [file],
        });
        showToast('تم فتح نافذة المشاركة بالبطاقة الجاهزة!');
        return;
      }

      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `${finalPhrase}\nباسم: ${name || 'اسمك الكريم'}\nصمّم بطاقتك عبر منصة يوم بدينا: ${SITE_ORIGIN}/studio`
        );
      }
      triggerBlobDownload(blob, 'founding-day-card-1727.png');
      showToast('تم نسخ رسالة التهنئة وتنزيل البطاقة لمشاركتها فوراً!');
    } catch {
      showToast('تم تجهيز بطاقتك! يمكنك مشاركتها عبر زر التنزيل.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-mustard text-light-on-mustard py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="sunburst" accentHex="#EBCE7B" opacityClass="opacity-35" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              أداة تصميم تفاعلية
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              استوديو تصميم بطاقة التأسيس
            </h1>
          </div>
          <p className="font-body text-sm sm:text-base max-w-md opacity-95 leading-relaxed">
            صمّم بطاقتك التراثية الخاصة باسمك، واختر القالب والزخارف النجدية وألوان الهوية وشاركها مع من تحب.
          </p>
        </div>
      </section>

      {/* Studio Workspace */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Controls Panel (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="card-name-input" className="font-label text-sm font-bold text-light-primary">
              الاسم على البطاقة
            </label>
            <input
              id="card-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسمك هنا..."
              className="w-full px-4 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface-container-low font-body text-base focus:outline-none focus:ring-2 focus:ring-golden-sand focus:border-golden-sand"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="card-phrase-select" className="font-label text-sm font-bold text-light-primary">
              عبارة التهنئة
            </label>
            <select
              id="card-phrase-select"
              value={selectedPhrase}
              disabled={useCustomPhrase}
              onChange={(e) => setSelectedPhrase(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface-container-low font-body text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-golden-sand disabled:opacity-50"
            >
              {CURATED_PHRASES.map((phrase) => (
                <option key={phrase} value={phrase}>
                  {phrase}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={useCustomPhrase}
                onChange={(e) => setUseCustomPhrase(e.target.checked)}
                className="rounded border-light-outline-variant text-light-primary focus:ring-golden-sand"
              />
              <span className="font-label text-xs sm:text-sm text-light-on-surface-variant">
                كتابة عبارة مخصصة
              </span>
            </label>

            {useCustomPhrase && (
              <input
                type="text"
                value={customPhrase}
                onChange={(e) => setCustomPhrase(e.target.value)}
                placeholder="اكتب تهنئتك الخاصة ليوم التأسيس..."
                maxLength={110}
                className="w-full px-4 py-2.5 rounded-xl border border-golden-sand bg-light-surface-container-low font-body text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-golden-sand"
              />
            )}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-label text-sm font-bold text-light-primary">
              قالب الهوية واللون
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {STUDIO_THEMES.map((tpl) => {
                const isSelected = tpl.id === activeTheme.id;
                const pat = THEME_PATTERNS[tpl.id] || 'palms';
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setThemeId(tpl.id)}
                    aria-pressed={isSelected}
                    className={`relative overflow-hidden py-2.5 px-3 rounded-xl font-label text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      tpl.bgClass
                    } ${
                      isSelected
                        ? 'border-2 border-golden-sand ring-2 ring-golden-sand/40 scale-[1.02]'
                        : 'border border-black/15 opacity-90 hover:opacity-100'
                    }`}
                  >
                    <PillarMotifPattern
                      type={pat}
                      accentHex={tpl.accentHex}
                      opacityClass="opacity-32"
                    />
                    {isSelected && <Check className="relative z-10 w-3.5 h-3.5 shrink-0" />}
                    <span className="relative z-10">{tpl.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
            <label className="inline-flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showNajdiFrame}
                onChange={(e) => setShowNajdiFrame(e.target.checked)}
                className="rounded border-light-outline-variant text-light-primary focus:ring-golden-sand"
              />
              <span className="font-label text-sm font-bold text-light-primary">
                إطار النقوش النجدية
              </span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleDownload()}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-light-primary text-light-on-primary border border-golden-sand font-label text-sm sm:text-base font-bold hover:bg-light-primary-container transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{busy ? 'جارٍ التجهيز...' : 'حفظ البطاقة (PNG)'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => void handleShare()}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm sm:text-base font-bold hover:bg-golden-sand hover:text-light-primary transition-colors cursor-pointer disabled:opacity-60"
            >
              <Share2 className="w-4 h-4" />
              <span>مشاركة</span>
            </button>
          </div>

          {toastMsg && (
            <div
              role="status"
              className="text-center font-label text-xs sm:text-sm font-bold text-light-primary bg-light-secondary-container border border-golden-sand p-3 rounded-xl"
            >
              {toastMsg}
            </div>
          )}
        </div>

        {/* Live Card Preview (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-5 sm:p-10 rounded-2xl bg-light-surface-container border border-light-outline-variant">
          <div
            className={`w-full max-w-xl p-6 sm:p-9 rounded-2xl border-4 border-golden-sand shadow-2xl flex flex-col items-center text-center relative overflow-hidden transition-colors duration-200 ${activeTheme.bgClass}`}
          >
            <PillarMotifPattern
              type={THEME_PATTERNS[activeTheme.id] || 'palms'}
              accentHex={activeTheme.accentHex}
              opacityClass="opacity-30"
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/22 via-transparent to-black/22"
              aria-hidden="true"
            />
            <div
              className={`relative z-10 w-full p-6 sm:p-8 rounded-xl flex flex-col items-center gap-4 sm:gap-5 ${
                showNajdiFrame ? 'border-2 border-dashed border-golden-sand/75' : ''
              }`}
            >
              <TreeOfLifeSvg variant="mini" size={88} />

              <span className="font-label text-xs sm:text-sm font-bold text-golden-sand">
                22 فبراير — يوم التأسيس السعودي
              </span>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-balance leading-snug">
                {finalPhrase}
              </h2>

              <div className="pt-4 border-t border-golden-sand/50 w-52 max-w-full">
                <span className="block font-label text-xs opacity-85">باسم</span>
                <span className="block font-headline text-xl sm:text-2xl font-bold text-golden-sand mt-1">
                  {name.trim() || 'اسمك الكريم'}
                </span>
              </div>

              <span className="font-mono text-xs opacity-75 tabular-nums">
                1139هـ — 1727م · يوم بدينا
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
