import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Play,
  RotateCcw,
  Share2,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  CHALLENGE_TRACKS,
  type ChallengeTrackId,
} from '../data/heritageData';
import { PillarMotifPattern, type HeritagePatternType } from '../components/NajdiPatterns';
import { SourcePopover } from '../components/SourcePopover';
import { buildHref, useRouter } from '../router';
import {
  decodeChallengePayload,
  encodeChallengePayload,
  generateChallengeId,
  getChallengeRankTitle,
  loadSavedChallenges,
  saveChallengeEntry,
  type ChallengePayload,
  type SavedChallengeEntry,
} from '../utils/challengeCodec';

const TRACK_ORDER: ChallengeTrackId[] = ['diriyah', 'attire-crafts', 'regions'];

const TRACK_PATTERNS: Record<ChallengeTrackId, { pattern: HeritagePatternType; accent: string }> = {
  diriyah: { pattern: 'royal-emerald', accent: '#C8A45D' },
  'attire-crafts': { pattern: 'arches', accent: '#F6A593' },
  regions: { pattern: 'diamonds', accent: '#7CE8E1' },
};

export default function ChallengePage() {
  const { search, navigate } = useRouter();

  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(() => {
    const params = new URLSearchParams(search);
    return decodeChallengePayload(params.get('c'));
  });

  useEffect(() => {
    const params = new URLSearchParams(search);
    const decoded = decodeChallengePayload(params.get('c'));
    setIncomingChallenge(decoded);
    if (decoded) {
      setSelectedTrackId(decoded.trackId);
    }
  }, [search]);

  const [selectedTrackId, setSelectedTrackId] = useState<ChallengeTrackId>(
    incomingChallenge?.trackId || 'diriyah'
  );
  const [challengerName, setChallengerName] = useState('فيصل بن خالد');

  // Playing state
  const [mode, setMode] = useState<'lobby' | 'playing' | 'summary'>('lobby');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [activeChallengeId, setActiveChallengeId] = useState<string>(() =>
    generateChallengeId()
  );
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const [savedHistory, setSavedHistory] = useState<SavedChallengeEntry[]>(() =>
    loadSavedChallenges()
  );

  const track = CHALLENGE_TRACKS[selectedTrackId];
  const questions = track.questions;
  const currentQ = questions[qIndex];

  const startTrack = (trackId: ChallengeTrackId) => {
    setSelectedTrackId(trackId);
    setMode('playing');
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setActiveChallengeId(incomingChallenge?.id || generateChallengeId());
  };

  const handleAnswer = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((prev) => prev + 1);
      setSelectedOpt(null);
    } else {
      const entry: SavedChallengeEntry = {
        id: activeChallengeId,
        trackId: selectedTrackId,
        creatorName: incomingChallenge
          ? incomingChallenge.creatorName
          : challengerName.trim() || 'متحدّي التأسيس',
        creatorScore: incomingChallenge ? incomingChallenge.creatorScore : score,
        total: questions.length,
        createdAt: new Date().toISOString(),
        friendName: incomingChallenge
          ? challengerName.trim() || 'صديق'
          : undefined,
        friendScore: incomingChallenge ? score : undefined,
      };
      saveChallengeEntry(entry);
      setSavedHistory(loadSavedChallenges());
      setMode('summary');
    }
  };

  const buildShareUrl = (scoreToShare: number) => {
    const payload: ChallengePayload = {
      id: activeChallengeId,
      trackId: selectedTrackId,
      creatorName: challengerName.trim() || 'متحدّي التأسيس',
      creatorScore: scoreToShare,
      total: questions.length,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const token = encodeChallengePayload(payload);
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://fds421885-debug.github.io';
    return `${origin}${buildHref('/challenge')}?c=${token}`;
  };

  const copyInviteLink = async (scoreToShare: number) => {
    const url = buildShareUrl(scoreToShare);
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      setCopiedMsg('تم نسخ رابط التحدي الخاص بك لمشاركته مع أصدقائك!');
    } catch {
      setCopiedMsg(`رابط التحدي: ${url}`);
    }
    window.setTimeout(() => setCopiedMsg(null), 5000);
  };

  const latestOwnScore = mode === 'summary' ? score : 0;
  const pct =
    questions.length > 0 ? Math.round((latestOwnScore / questions.length) * 100) : 0;
  const rankTitle = getChallengeRankTitle(latestOwnScore, questions.length);

  return (
    <div className="flex flex-col flex-1">
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-light-burgundy text-light-on-burgundy py-10 sm:py-12 border-b-2 border-golden-sand">
        <PillarMotifPattern type="peaks" accentHex="#F48FB1" opacityClass="opacity-35" />
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-xs sm:text-sm font-bold opacity-90">
              منافسة ثقافية شبابية
            </span>
            <h1 className="font-display text-[28px] leading-[36px] sm:text-[38px] sm:leading-[48px] font-bold">
              تحدي الأصدقاء في يوم التأسيس
            </h1>
          </div>
          <p className="font-body text-sm sm:text-base max-w-md opacity-95 leading-relaxed">
            اختر مسار التحدي، حقّق نتيجتك، وأرسل رابط التحدي لأصدقائك لمقارنة النتائج في معرفة تاريخ وتراث المملكة.
          </p>
        </div>
      </section>

      {/* Incoming Friend Challenge Banner */}
      {incomingChallenge && (
        <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6">
          <div className="p-5 rounded-2xl bg-light-secondary-container text-light-on-secondary-container border-2 border-golden-sand flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-bold">
                دعوة تحدٍ نشطة · رمز {incomingChallenge.id}
              </span>
              <h2 className="font-headline text-lg sm:text-xl font-bold">
                تحدّاك «{incomingChallenge.creatorName}» في {CHALLENGE_TRACKS[incomingChallenge.trackId].title}
              </h2>
              <p className="font-body text-sm">
                نتيجة {incomingChallenge.creatorName}: {incomingChallenge.creatorScore} من{' '}
                {incomingChallenge.total}. اكتب اسمك ثم ابدأ نفس الأسئلة الآن!
              </p>
            </div>
            {mode === 'lobby' && (
              <button
                type="button"
                onClick={() => startTrack(incomingChallenge.trackId)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-bold shrink-0 cursor-pointer hover:bg-light-primary-container"
              >
                <Play className="w-4 h-4" />
                <span>اقبل التحدي وابدأ</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="max-w-7xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left / Main Area (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {mode === 'lobby' && (
            <>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary">
                اختر تحديًا للبدء
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {TRACK_ORDER.map((id) => {
                  const t = CHALLENGE_TRACKS[id];
                  const isActive = id === selectedTrackId;
                  const trackPat = TRACK_PATTERNS[id];
                  return (
                    <article
                      key={id}
                      onClick={() => setSelectedTrackId(id)}
                      className={`relative overflow-hidden p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 transition-all cursor-pointer ${
                        t.bgClass
                      } ${t.textClass} ${
                        isActive ? 'border-golden-sand shadow-lg' : 'border-transparent opacity-95'
                      }`}
                    >
                      <PillarMotifPattern
                        type={trackPat.pattern}
                        accentHex={trackPat.accent}
                        opacityClass="opacity-38"
                      />
                      <div
                        className="absolute inset-0 pointer-events-none bg-gradient-to-l from-black/28 via-black/10 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex flex-col gap-1.5">
                        <h3 className="font-headline text-lg sm:text-xl font-bold">
                          {t.title}
                        </h3>
                        <p className="font-body text-sm opacity-95 leading-relaxed">
                          {t.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startTrack(id);
                        }}
                        className="relative z-10 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary border border-golden-sand/60 font-label text-sm font-bold shrink-0 cursor-pointer hover:bg-golden-sand hover:text-light-primary transition-colors"
                      >
                        ابدأ التحدي
                      </button>
                    </article>
                  );
                })}
              </div>

              {savedHistory.length > 0 && (
                <div className="p-5 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3 mt-2">
                  <h3 className="font-headline text-base font-bold text-light-primary">
                    سجل التحديات المحفوظة على هذا الجهاز
                  </h3>
                  <div className="flex flex-col gap-2">
                    {savedHistory.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm p-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60"
                      >
                        <span className="font-bold text-light-primary">
                          {CHALLENGE_TRACKS[item.trackId].title}
                        </span>
                        <span className="font-mono text-light-secondary tabular-nums">
                          {item.friendScore !== undefined
                            ? `${item.friendName || 'أنت'}: ${item.friendScore}/${item.total} ضد ${item.creatorName}: ${item.creatorScore}/${item.total}`
                            : `${item.creatorName}: ${item.creatorScore}/${item.total}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {mode === 'playing' && (
            <div className="p-5 sm:p-7 rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-bold">
                  {track.title}
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-light-secondary tabular-nums">
                  {qIndex + 1} / {questions.length}
                </span>
              </div>

              <h2 className="font-headline text-xl sm:text-2xl font-bold text-light-primary leading-snug">
                {currentQ.question}
              </h2>

              <div className="grid grid-cols-1 gap-3">
                {currentQ.options.map((opt, idx) => {
                  let cls =
                    'bg-light-surface-container border-light-outline-variant hover:bg-light-surface-container-high';
                  if (selectedOpt !== null) {
                    if (idx === currentQ.correctIndex) {
                      cls = 'bg-light-lime text-light-on-lime border-golden-sand font-bold';
                    } else if (idx === selectedOpt) {
                      cls =
                        'bg-light-error-container text-light-on-error-container border-light-error';
                    } else {
                      cls = 'bg-light-surface-container-low opacity-60';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`p-4 rounded-xl border-2 text-right font-body text-base flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default transition-colors ${cls}`}
                    >
                      <span>{opt}</span>
                      {selectedOpt !== null && idx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                      )}
                      {selectedOpt !== null &&
                        idx === selectedOpt &&
                        idx !== currentQ.correctIndex && (
                          <XCircle className="w-5 h-5 shrink-0" />
                        )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="p-4 rounded-xl bg-light-surface-container border border-light-outline-variant flex flex-col gap-3">
                  <p className="font-body text-sm text-light-on-surface leading-relaxed">
                    {currentQ.explanation}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <SourcePopover referenceIds={currentQ.referenceIds} />
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-sm font-bold cursor-pointer"
                    >
                      <span>
                        {qIndex + 1 < questions.length ? 'السؤال التالي' : 'إنهاء التحدي'}
                      </span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {mode === 'summary' && (
            <div className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border-2 border-golden-sand shadow-sm flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="font-label text-xs font-bold text-light-secondary">
                  اكتمل التحدي · {track.title}
                </span>
                <Trophy className="w-6 h-6 text-golden-sand" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-light-primary">
                نتيجتك: {score} من {questions.length} ({pct}%)
              </h2>

              {incomingChallenge && (
                <div className="p-4 rounded-xl bg-light-surface-container border border-golden-sand/60 grid grid-cols-2 gap-4 text-center">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs text-light-on-surface-variant">
                      {incomingChallenge.creatorName}
                    </span>
                    <span className="font-mono text-2xl font-bold text-light-primary tabular-nums">
                      {incomingChallenge.creatorScore}/{incomingChallenge.total}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-r border-light-outline-variant">
                    <span className="font-label text-xs text-light-on-surface-variant">
                      {challengerName.trim() || 'أنت'}
                    </span>
                    <span className="font-mono text-2xl font-bold text-saudi-green tabular-nums">
                      {score}/{questions.length}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void copyInviteLink(score)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary border border-golden-sand font-label text-sm font-bold cursor-pointer hover:bg-light-primary-container"
                >
                  <Copy className="w-4 h-4" />
                  <span>نسخ رابط التحدي بنتيجتي</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIncomingChallenge(null);
                    navigate('/challenge', { replace: true });
                    setMode('lobby');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface-container text-light-primary font-label text-sm font-bold cursor-pointer hover:bg-light-surface-container-high"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>تحدٍ جديد</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right / Challenger Badge & Invite Panel (5 cols) */}
        <aside className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-light-primary-container text-light-on-primary border-2 border-golden-sand flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <span className="font-label text-xs font-bold text-golden-sand">بطاقة المتحدي</span>
            <Trophy className="w-6 h-6 text-golden-sand" />
          </div>

          <h2 className="font-headline text-xl sm:text-2xl font-bold">شهادة التحدي باسمك</h2>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ch-name" className="font-label text-xs text-light-on-primary-container">
              اسم المتحدي
            </label>
            <input
              id="ch-name"
              type="text"
              value={challengerName}
              onChange={(e) => setChallengerName(e.target.value)}
              placeholder="اكتب اسمك..."
              className="w-full px-4 py-2.5 rounded-xl bg-light-primary border border-golden-sand text-light-on-primary font-body text-base focus:outline-none focus:ring-2 focus:ring-golden-sand"
            />
          </div>

          <div className="p-5 rounded-xl bg-light-primary border border-golden-sand text-center flex flex-col gap-1.5">
            <span className="font-label text-xs font-bold text-golden-sand">
              {mode === 'summary' ? rankTitle : track.badgeTitle}
            </span>
            <span className="font-headline text-2xl font-bold text-light-on-primary">
              {challengerName.trim() || 'اسمك'}
            </span>
            <span className="font-mono text-xs text-light-on-primary-container tabular-nums">
              {mode === 'summary'
                ? `النتيجة: ${pct}% — ${track.title}`
                : `${track.title} · ${questions.length} أسئلة`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => void copyInviteLink(latestOwnScore)}
            className="w-full py-3 px-5 rounded-full bg-light-secondary text-light-on-secondary border border-golden-sand font-label text-sm sm:text-base font-bold hover:bg-golden-sand hover:text-light-primary transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {copiedMsg ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            <span>نسخ رابط دعوة الأصدقاء</span>
          </button>

          {copiedMsg && (
            <p className="text-center font-label text-xs font-bold text-golden-sand bg-light-primary/70 p-2.5 rounded-lg">
              {copiedMsg}
            </p>
          )}
        </aside>
      </section>
    </div>
  );
}
