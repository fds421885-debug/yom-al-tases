import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { HISTORICAL_REFERENCES } from '../data/references';
import { AppLink } from '../router';

const GROUPS = [
  {
    id: 'official-history',
    title: '1. الوثائق الرسمية وتاريخ التأسيس',
    defaultOpen: true,
    ids: [
      'uqn-royal-order',
      'saudipedia-founding-day',
      'saudipedia-first-state',
      'saudipedia-first-rulers',
      'saudipedia-second-state',
      'saudipedia-second-rulers',
      'saudipedia-history',
    ],
  },
  {
    id: 'heritage-unesco',
    title: '2. التراث العمراني والثقافي العالمي',
    defaultOpen: false,
    ids: [
      'saudipedia-turaif',
      'saudipedia-salwa',
      'unesco-turaif',
      'saudipedia-qasr-alhukm',
      'saudipedia-imam-turki-mosque',
      'saudipedia-qasr-masmak',
      'whc-jeddah',
      'saudipedia-jeddah',
      'whc-ahsa',
      'saudipedia-ahsa',
      'saudipedia-hima',
      'saudipedia-aljouf-region',
      'saudipedia-unesco-ich',
      'ich-ardah',
    ],
  },
  {
    id: 'identity-attire',
    title: '3. الهوية البصرية والأزياء التقليدية والحرف',
    defaultOpen: false,
    ids: [
      'saudipedia-logo',
      'saudipedia-coffee',
      'saudipedia-ardah',
      'saudipedia-sadu',
      'saudipedia-qatt',
      'saudipedia-riyadh-attire',
      'saudipedia-makkah-attire',
      'saudipedia-east-attire',
      'saudipedia-asir-attire',
      'saudipedia-aljouf-attire',
      'saudipedia-hail-attire',
      'saudipedia-nb-attire',
      'saudipedia-tabuk-attire',
    ],
  },
  {
    id: 'regional-foods-arts',
    title: '4. المأكولات الشعبية والفنون الأدائية في المناطق',
    defaultOpen: false,
    ids: [
      'saudipedia-riyadh-food',
      'saudipedia-makkah-food',
      'saudipedia-east-food',
      'saudipedia-asir-food',
      'saudipedia-aljouf-food',
      'saudipedia-hail-food',
      'saudipedia-nb-food',
      'saudipedia-samri',
      'saudipedia-khatwa',
      'saudipedia-dahha',
      'saudipedia-fjiri',
    ],
  },
];

export default function SourcesPage() {
  const refMap = Object.fromEntries(HISTORICAL_REFERENCES.map((r) => [r.id, r]));

  return (
    <div className="flex flex-col flex-1">
      {/* Header Banner */}
      <section className="bg-light-surface-container-low py-10 sm:py-12 border-b border-light-outline-variant">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col gap-2">
          <span className="font-label text-xs sm:text-sm font-bold text-light-secondary">
            التوثيق العلمي والتاريخي
          </span>
          <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold text-light-primary">
            المصادر والمراجع المعتمدة
          </h1>
          <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-2xl leading-relaxed">
            تجمع هذه الصفحة المراجع التاريخية والثقافية الرسمية التي استُند إليها في محتوى منصة «يوم بدينا».
          </p>
        </div>
      </section>

      {/* Accordion Groups */}
      <section className="max-w-5xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 flex flex-col gap-5">
        {GROUPS.map((group) => {
          const items = group.ids
            .map((id) => refMap[id])
            .filter(Boolean);

          return (
            <details
              key={group.id}
              open={group.defaultOpen}
              className="p-5 sm:p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
            >
              <summary className="font-headline text-lg sm:text-xl font-bold text-light-primary cursor-pointer">
                {group.title}
              </summary>

              <div className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((ref) => (
                  <article
                    key={ref.id}
                    className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3"
                  >
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-xs font-bold text-light-secondary">
                          {ref.organization}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-label shrink-0 ${
                            ref.verified ? 'text-saudi-green' : 'text-light-secondary'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{ref.verified ? 'تم التحقق' : 'رابط رسمي'}</span>
                        </span>
                      </div>
                      <h2 className="font-headline text-base font-bold text-light-primary">
                        {ref.title}
                      </h2>
                      <p className="font-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                        {ref.supports}
                      </p>
                    </div>

                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-light-primary hover:text-light-secondary underline underline-offset-4 pt-2 border-t border-light-outline-variant/60"
                    >
                      <span>عرض المرجع الرسمي</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            </details>
          );
        })}

        <div className="pt-4">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-bold hover:bg-light-primary-container"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الصفحة الرئيسية</span>
          </AppLink>
        </div>
      </section>
    </div>
  );
}
