import { useState } from 'react';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import { getReferencesByIds } from '../data/references';

interface SourcePopoverProps {
  referenceIds: string[];
  label?: string;
  tone?: 'light' | 'dark';
}

export function SourcePopover({
  referenceIds,
  label = 'اعرف المصدر',
  tone = 'light',
}: SourcePopoverProps) {
  const [open, setOpen] = useState(false);
  const refs = getReferencesByIds(referenceIds);

  if (refs.length === 0) return null;

  const btnClasses =
    tone === 'dark'
      ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-golden-sand/50 bg-light-primary text-golden-sand hover:bg-golden-sand hover:text-light-primary font-label text-xs font-bold transition-colors cursor-pointer'
      : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-golden-sand/60 bg-light-surface-container-low text-light-secondary hover:bg-light-secondary hover:text-light-on-secondary font-label text-xs font-bold transition-colors cursor-pointer';

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={btnClasses}>
        <BookOpen className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6 bg-[#002819]/75 overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label="المصادر التاريخية الموثقة"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[88dvh] flex flex-col rounded-2xl bg-light-surface-container-lowest text-light-on-surface border-2 border-golden-sand shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-4 bg-light-primary text-light-on-primary border-b border-golden-sand shrink-0">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-golden-sand" />
                <h3 className="font-headline text-base font-bold">المصادر والمراجع التاريخية</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق نافذة المصادر"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-5 flex flex-col gap-3">
              {refs.map((ref) => (
                <div
                  key={ref.id}
                  className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-label text-xs font-bold text-light-secondary">
                      {ref.organization}
                    </span>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-label font-bold text-light-primary hover:text-light-secondary underline underline-offset-4 shrink-0"
                    >
                      <span>فتح المصدر</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <h4 className="font-headline text-sm font-bold text-light-primary">{ref.title}</h4>
                  <p className="font-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                    {ref.supports}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
