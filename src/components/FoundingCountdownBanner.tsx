import { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';

const RIYADH_OFFSET_MS = 3 * 60 * 60 * 1000;
const FOUNDING_MONTH_INDEX = 1; // February (0-indexed)
const FOUNDING_DAY = 22;

interface CountdownState {
  isFoundingDay: boolean;
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getFoundingCountdown(nowMs: number = Date.now()): CountdownState {
  const riyadhWall = new Date(nowMs + RIYADH_OFFSET_MS);
  const rYear = riyadhWall.getUTCFullYear();
  const rMonth = riyadhWall.getUTCMonth();
  const rDay = riyadhWall.getUTCDate();

  if (rMonth === FOUNDING_MONTH_INDEX && rDay === FOUNDING_DAY) {
    return {
      isFoundingDay: true,
      targetYear: rYear,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const isBeforeFoundingDayThisYear =
    rMonth < FOUNDING_MONTH_INDEX ||
    (rMonth === FOUNDING_MONTH_INDEX && rDay < FOUNDING_DAY);

  const targetYear = isBeforeFoundingDayThisYear ? rYear : rYear + 1;
  const targetUtcMs =
    Date.UTC(targetYear, FOUNDING_MONTH_INDEX, FOUNDING_DAY, 0, 0, 0) - RIYADH_OFFSET_MS;

  const diffSeconds = Math.max(0, Math.floor((targetUtcMs - nowMs) / 1000));
  const days = Math.floor(diffSeconds / 86400);
  const hours = Math.floor((diffSeconds % 86400) / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return {
    isFoundingDay: false,
    targetYear,
    days,
    hours,
    minutes,
    seconds,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function FoundingCountdownBanner() {
  const [countdown, setCountdown] = useState<CountdownState>(() => getFoundingCountdown());

  useEffect(() => {
    const sync = () => setCountdown(getFoundingCountdown());
    sync();

    const intervalId = window.setInterval(sync, 1000);
    const handleVisibility = () => {
      if (!document.hidden) sync();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (countdown.isFoundingDay) {
    return null;
  }

  const units = [
    { label: 'يوم', value: String(countdown.days) },
    { label: 'ساعة', value: padTwo(countdown.hours) },
    { label: 'دقيقة', value: padTwo(countdown.minutes) },
    { label: 'ثانية', value: padTwo(countdown.seconds) },
  ];

  return (
    <div
      role="region"
      aria-label="العد التنازلي ليوم التأسيس السعودي"
      className="bg-gradient-to-l from-[#001E13] via-[#06402B] to-[#001E13] text-light-on-primary border-b border-golden-sand/50"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center justify-center gap-2 text-center sm:text-right">
          <CalendarClock className="w-4 h-4 text-golden-sand shrink-0" aria-hidden="true" />
          <p className="font-label text-xs sm:text-sm font-bold text-light-on-primary leading-snug">
            كم باقي على يوم التأسيس السعودي{' '}
            <span className="text-[#FDD589] font-mono tabular-nums">
              (22 فبراير {countdown.targetYear}م)
            </span>
          </p>
        </div>

        <div
          className="flex items-center justify-center gap-1.5 sm:gap-2 shrink-0"
          aria-live="off"
        >
          {units.map((unit, index) => (
            <div key={unit.label} className="flex items-center gap-1.5 sm:gap-2">
              <div className="flex flex-col items-center justify-center min-w-[46px] sm:min-w-[54px] px-2 py-0.5 sm:py-1 rounded-md bg-[#002819]/90 border border-golden-sand/45">
                <span className="font-mono text-sm sm:text-base font-semibold text-[#FDD589] tabular-nums leading-tight">
                  {unit.value}
                </span>
                <span className="font-label text-[10px] sm:text-[11px] font-medium text-[#E8E2D5] leading-tight">
                  {unit.label}
                </span>
              </div>
              {index < units.length - 1 && (
                <span
                  className="font-mono text-xs sm:text-sm font-bold text-golden-sand/80 select-none"
                  aria-hidden="true"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
