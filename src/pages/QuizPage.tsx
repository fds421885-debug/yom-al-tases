import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
  Share2,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/heritageData';
import { PillarMotifPattern } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';
import { TreeOfLifeSvg } from '../components/TreeOfLifeSvg';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { AppLink, SITE_ORIGIN } from '../router';
import { renderCertificateCanvas, triggerBlobDownload } from '../utils/canvasExport';
import { getChallengeRankTitle } from '../utils/challengeCodec';

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [participantName, setParticipantName] = useState('');
  const [downloading, setDownloading] = useState(false);

  const { prefersReducedMotion } = useMotionConfig();

  const question = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null || timedOut;
  const isCorrect = selectedOption === question.correctIndex;
  const total = QUIZ_QUESTIONS.length;
  const progressPct = ((currentIndex + 1) / total) * 100;

  useEffect(() => {
    if (!timerEnabled || finished || hasAnswered) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimedOut(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, finished, hasAnswered]);

  const handleToggleTimer = (checked: boolean) => {
    setTimerEnabled(checked);
    setSecondsLeft(30);
  };

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTimedOut(false);
      setSecondsLeft(30);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setTimedOut(false);
    setScore(0);
    setFinished(false);
    setSecondsLeft(30);
  };

  const rankTitle = getChallengeRankTitle(score, total);

  const handleDownloadCertificate = useCallback(async () => {
    try {
      setDownloading(true);
      const blob = await renderCertificateCanvas({
        name: participantName.trim() || 'مشارك متميز',
        score,
        total,
        rankTitle,
      });
      triggerBlobDownload(blob, 'saudi-founding-day-certificate.png');
    } finally {
      setDownloading(false);
    }
  }, [participantName, score, total, rankTitle]);

  const shareText = `حققت نتيجة ${score} من ${total} (${rankTitle}) في الاختبار الثقافي ليوم التأسيس السعودي — يوم بدينا 1727م! جرب الاختبار الآن: ${SITE_ORIGIN}/quiz`;

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-lavender text-light-on-lavender py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="chevrons" accentHex="#DCD5FA" opacityClass="opacity-35" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              مسابقة ثقافية تفاعلية
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              الاختبار الثقافي ليوم التأسيس
            </h1>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <label className="inline-flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full bg-white/15 border border-white/25">
              <input
                type="checkbox"
                checked={timerEnabled}
                onChange={(e) => handleToggleTimer(e.target.checked)}
                className="rounded border-light-surface text-light-primary focus:ring-golden-sand"
              />
              <span className="font-label text-xs sm:text-sm font-bold">تفعيل المؤقت (30 ث)</span>
            </label>
            {timerEnabled && !finished && (
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-sm font-bold tabular-nums ${
                  secondsLeft <= 8
                    ? 'bg-light-error text-light-on-error'
                    : 'bg-light-primary text-golden-sand border border-golden-sand'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{secondsLeft}s</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Quiz Content Container */}
      <section className="max-w-4xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={`q-${question.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-5 sm:p-8 rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand shadow-sm flex flex-col gap-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="px-3.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-xs sm:text-sm font-bold">
                  {question.category}
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-light-secondary tabular-nums">
                  السؤال {currentIndex + 1} من {total}
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                <motion.div
                  className="h-full bg-light-primary"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <h2 className="font-headline text-xl sm:text-2xl font-bold text-light-primary leading-snug">
                {question.question}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {question.options.map((opt, idx) => {
                  let optionStyle =
                    'bg-light-surface-container border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-high';
                  if (hasAnswered) {
                    if (idx === question.correctIndex) {
                      optionStyle =
                        'bg-light-lime text-light-on-lime border-golden-sand font-bold';
                    } else if (idx === selectedOption) {
                      optionStyle =
                        'bg-light-error-container text-light-on-error-container border-light-error';
                    } else {
                      optionStyle =
                        'bg-light-surface-container-low border-light-outline-variant/60 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`p-4 sm:p-5 rounded-xl border-2 text-right font-body text-base transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && idx === question.correctIndex && (
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                      )}
                      {hasAnswered && idx === selectedOption && idx !== question.correctIndex && (
                        <XCircle className="w-5 h-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="p-4 sm:p-5 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span
                      className={`font-label text-sm font-bold ${
                        timedOut
                          ? 'text-light-secondary'
                          : isCorrect
                          ? 'text-light-lime'
                          : 'text-light-error'
                      }`}
                    >
                      {timedOut
                        ? 'انتهى وقت السؤال — إليك الإجابة الصحيحة:'
                        : isCorrect
                        ? 'إجابة صحيحة!'
                        : 'إجابة غير موفقة — الإجابة الموثّقة هي:'}
                    </span>
                    <p className="font-body text-sm sm:text-base text-light-on-surface leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <SourcePopover referenceIds={question.referenceIds} />

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-sm font-bold cursor-pointer"
                    >
                      <span>{currentIndex + 1 < total ? 'السؤال التالي' : 'عرض الشهادة والنتيجة'}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="quiz-certificate"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="p-6 sm:p-10 rounded-2xl bg-light-primary-container text-light-on-primary border-2 border-golden-sand shadow-xl flex flex-col items-center text-center gap-6"
            >
              <div className="flex items-center gap-3">
                <TreeOfLifeSvg variant="mini" size={56} />
                <Award className="w-12 h-12 text-golden-sand" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-xs sm:text-sm text-golden-sand font-bold">
                  {rankTitle}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-golden-sand">
                  شهادة إنجاز ثقافية
                </h2>
                <p className="font-headline text-xl sm:text-2xl font-bold tabular-nums mt-1">
                  نتيجتك: {score} من {total} ({Math.round((score / total) * 100)}%)
                </p>
              </div>

              <p className="font-body text-sm sm:text-base text-light-surface-dim max-w-lg leading-relaxed">
                نبارك لك إتمام الاختبار الثقافي ليوم التأسيس السعودي. اكتب اسمك ليظهر على الشهادة، ثم حمّلها كصورة PNG أو شارك إنجازك مع أصدقائك.
              </p>

              {/* Name Input for Certificate */}
              <div className="w-full max-w-md flex flex-col gap-2 text-right">
                <label htmlFor="cert-name-input" className="font-label text-xs sm:text-sm font-bold text-golden-sand">
                  الاسم على الشهادة
                </label>
                <input
                  id="cert-name-input"
                  type="text"
                  value={participantName}
                  onChange={(e) => setParticipantName(e.target.value)}
                  placeholder="اكتب اسمك الكريم هنا..."
                  className="w-full px-4 py-3 rounded-xl bg-light-primary border border-golden-sand text-light-on-primary placeholder:text-light-on-primary-container/70 font-body text-base focus:outline-none focus:ring-2 focus:ring-golden-sand"
                />
              </div>

              {/* Certificate Preview Strip */}
              <div className="w-full max-w-md p-5 rounded-xl bg-light-surface text-light-primary border-2 border-golden-sand flex flex-col items-center gap-1.5">
                <span className="font-label text-xs text-light-secondary font-bold">
                  منصة يوم بدينا · 1139هـ / 1727م
                </span>
                <span className="font-headline text-xl font-bold">
                  {participantName.trim() || 'مشارك متميز'}
                </span>
                <span className="font-mono text-xs text-saudi-green font-bold tabular-nums">
                  {rankTitle} · {score}/{total}
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  disabled={downloading}
                  onClick={() => void handleDownloadCertificate()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-secondary hover:bg-golden-sand hover:text-light-primary text-light-on-secondary border border-golden-sand font-label text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'جارٍ التجهيز...' : 'تنزيل الشهادة (PNG)'}</span>
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-saudi-green hover:bg-saudi-green/90 text-white border border-golden-sand/50 font-label text-sm font-bold"
                >
                  <Share2 className="w-4 h-4" />
                  <span>مشاركة عبر واتساب</span>
                </a>

                <AppLink
                  to="/challenge"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-high font-label text-sm font-bold"
                >
                  <Trophy className="w-4 h-4 text-light-secondary" />
                  <span>تحدي الأصدقاء</span>
                </AppLink>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-golden-sand/60 text-golden-sand hover:bg-light-primary font-label text-sm font-bold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>إعادة الاختبار</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
