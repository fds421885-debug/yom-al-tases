import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/heritageData';
import { getReferencesByIds } from '../data/references';
import { SaduWeaveBand } from './NajdiPatterns';
import { useMotionConfig } from '../hooks/useMotionConfig';

type QuizPhase = 'invite' | 'playing' | 'results';

export function QuizSection() {
  const [phase, setPhase] = useState<QuizPhase>('invite');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState<boolean[]>([]);
  const { prefersReducedMotion } = useMotionConfig();

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const hasAnswered = selectedOption !== null;

  const startQuiz = () => {
    setPhase('playing');
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnswersLog([]);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setAnswersLog((prev) => [...prev, isCorrect]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setPhase('results');
    }
  };

  const getRankTitle = (finalScore: number) => {
    if (finalScore >= 5) return { title: 'سفير التراث السعودي', message: 'معرفة راسخة بتاريخ التأسيس وأصالة التراث السعودي المتنوع.' };
    if (finalScore >= 3) return { title: 'راوي الدرعية', message: 'إلمام متميز بمحطات التأسيس ورموزه الثقافية.' };
    return { title: 'مستكشف الجذور', message: 'بداية موفقة لاكتشاف إرث ثلاثة قرون، يمكنك إعادة المحاولة لتعزيز حصيلتك.' };
  };

  const progressPercent =
    phase === 'results' ? 100 : ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section id="craft" className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-20">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
      <AnimatePresence mode="wait">
        {phase === 'invite' && (
          <motion.article
            key="quiz-invite"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10 p-6 sm:p-10 rounded-2xl bg-light-primary-container text-light-on-primary border-2 border-golden-sand shadow-lg"
          >
            <div className="absolute inset-x-0 bottom-0 opacity-20 pointer-events-none">
              <SaduWeaveBand />
            </div>

            <div className="relative z-10 flex flex-col gap-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-primary">
                  اختبر ثقافتك التأسيسية
                </h2>
                <span className="font-mono text-xs sm:text-sm text-golden-sand tabular-nums">
                  6 أسئلة تفاعلية
                </span>
              </div>

              <p className="font-body text-base sm:text-lg text-light-surface-dim leading-relaxed">
                تحدٍ ثقافي تفاعلي من ستة أسئلة حول تاريخ التأسيس، وعناصر الشعار الرسمي، والعمارة، والأزياء والحرف التراثية، مع تصحيح فوري وشرح موثق لكل سؤال.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={startQuiz}
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="relative z-10 shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm sm:text-base font-bold whitespace-nowrap transition-colors duration-150 hover:bg-golden-sand hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand cursor-pointer"
            >
              <HelpCircle className="w-5 h-5" />
              <span>ابدأ الاختبار الثقافي</span>
            </motion.button>
          </motion.article>
        )}

        {phase === 'playing' && (
          <motion.div
            key="quiz-playing"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] }}
            className="rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand shadow-lg overflow-hidden"
          >
            {/* Quiz Header & Animated Progress Bar */}
            <div className="bg-light-primary text-light-on-primary p-5 sm:p-7 border-b border-golden-sand/50">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="font-label text-xs sm:text-sm text-golden-sand font-bold">
                    {currentQuestion.category}
                  </span>
                  <span aria-hidden="true" className="text-golden-sand/50">·</span>
                  <span className="font-mono text-xs sm:text-sm text-light-surface-dim tabular-nums">
                    سؤال {currentIndex + 1} من {totalQuestions}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-golden-sand tabular-nums">
                    النقاط: {score} / {totalQuestions}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPhase('invite')}
                    className="text-xs font-label text-light-surface-dim hover:text-golden-sand transition-colors cursor-pointer"
                  >
                    إلغاء
                  </button>
                </div>
              </div>

              {/* Animated Progress Track */}
              <div className="h-2 w-full rounded-full bg-light-primary-container overflow-hidden">
                <motion.div
                  className="h-full bg-golden-sand rounded-full"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* Question Stage */}
            <div className="p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
                  transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
                  className="flex flex-col gap-6"
                >
                  <h3 className="font-headline text-xl sm:text-2xl font-bold text-light-primary leading-snug">
                    {currentQuestion.question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentQuestion.options.map((option, idx) => {
                      const isCorrectOption = idx === currentQuestion.correctIndex;
                      const isUserSelected = idx === selectedOption;

                      let buttonStyle =
                        'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-golden-sand hover:bg-light-surface-container';

                      if (hasAnswered) {
                        if (isCorrectOption) {
                          buttonStyle =
                            'bg-saudi-green/12 text-light-primary border-saudi-green ring-1 ring-saudi-green';
                        } else if (isUserSelected && !isCorrectOption) {
                          buttonStyle =
                            'bg-light-error-container/70 text-light-on-error-container border-light-error';
                        } else {
                          buttonStyle =
                            'bg-light-surface-container-low/60 text-light-on-surface-variant border-light-outline-variant/60 opacity-70';
                        }
                      }

                      return (
                        <motion.button
                          key={option}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => handleSelectOption(idx)}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: prefersReducedMotion ? 0 : idx * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          whileHover={hasAnswered || prefersReducedMotion ? undefined : { y: -2 }}
                          whileTap={hasAnswered || prefersReducedMotion ? undefined : { scale: 0.985 }}
                          className={`text-right flex items-center justify-between gap-3 p-4 sm:p-5 rounded-xl border font-body text-sm sm:text-base font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-sand ${
                            hasAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${buttonStyle}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-light-surface-container text-light-primary font-mono text-xs font-bold shrink-0 tabular-nums">
                              {idx + 1}
                            </span>
                            <span>{option}</span>
                          </span>

                          {hasAnswered && isCorrectOption && (
                            <CheckCircle2 className="w-5 h-5 text-saudi-green shrink-0" />
                          )}
                          {hasAnswered && isUserSelected && !isCorrectOption && (
                            <XCircle className="w-5 h-5 text-light-error shrink-0" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Immediate Historical Explanation & Next Button */}
                  <AnimatePresence>
                    {hasAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-light-surface-container border border-golden-sand/60"
                      >
                        <div className="flex flex-col gap-1">
                          <span
                            className={`font-label text-xs font-bold ${
                              selectedOption === currentQuestion.correctIndex
                                ? 'text-saudi-green'
                                : 'text-light-error'
                            }`}
                          >
                            {selectedOption === currentQuestion.correctIndex
                              ? 'إجابة صحيحة — أحسنت!'
                              : 'إجابة غير دقيقة — تعرّف على المعلومة:'}
                          </span>
                          <p className="font-body text-sm sm:text-base text-light-on-surface leading-relaxed">
                            {currentQuestion.explanation}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                            <span className="font-label text-xs font-bold text-light-primary">المرجع:</span>
                            {getReferencesByIds(currentQuestion.referenceIds).map((ref) => (
                              <a
                                key={ref.id}
                                href={ref.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-label text-xs font-bold text-light-secondary hover:text-light-primary underline underline-offset-4"
                              >
                                <span>{ref.title}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleNext}
                          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
                        >
                          <span>
                            {currentIndex + 1 < totalQuestions
                              ? 'السؤال التالي'
                              : 'عرض النتيجة النهائية'}
                          </span>
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {phase === 'results' && (
          <motion.div
            key="quiz-results"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl bg-light-primary text-light-on-primary border-2 border-golden-sand p-6 sm:p-10 shadow-xl"
          >
            <div className="absolute inset-x-0 top-0 opacity-25 pointer-events-none">
              <SaduWeaveBand />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center gap-5 max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-light-primary-container border-2 border-golden-sand flex items-center justify-center text-golden-sand">
                <Award className="w-8 h-8" />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-sm text-golden-sand tabular-nums">
                  النتيجة النهائية · {score} من {totalQuestions}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                  {getRankTitle(score).title}
                </h3>
                <p className="font-body text-base sm:text-lg text-light-surface-dim mt-1">
                  {getRankTitle(score).message}
                </p>
              </div>

              {/* Per-Question Results Summary Dots with Labels */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 py-2">
                {answersLog.map((correct, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums border ${
                      correct
                        ? 'bg-saudi-green/35 border-light-on-primary-container text-white'
                        : 'bg-light-tertiary-container/60 border-light-on-tertiary-container/40 text-light-surface-dim'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-golden-sand" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-light-on-tertiary-container" />
                    )}
                    <span>س{idx + 1}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-light-secondary hover:bg-golden-sand text-light-on-secondary hover:text-light-primary border border-golden-sand font-label text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>إعادة المحاولة</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPhase('invite')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary-container hover:bg-saudi-green text-light-on-primary border border-golden-sand/50 font-label text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-golden-sand" />
                  <span>العودة للواجهة</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.div>
    </section>
  );
}
