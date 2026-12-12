import type { CulturalPillar } from '../data/heritageData';

export function NajdiShurfatBorder({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`w-full h-5 ${className}`}
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="najdi-shurfat" width="48" height="24" patternUnits="userSpaceOnUse">
          <polygon points="0,24 12,4 24,24" fill="#C8A45D" fillOpacity="0.45" />
          <polygon points="24,24 36,4 48,24" fill="#77AC90" fillOpacity="0.35" />
          <circle cx="12" cy="18" r="2" fill="#FFF9EE" fillOpacity="0.6" />
          <circle cx="36" cy="18" r="2" fill="#C8A45D" fillOpacity="0.7" />
        </pattern>
      </defs>
      <rect width="1200" height="24" fill="url(#najdi-shurfat)" />
    </svg>
  );
}

export function SaduWeaveBand({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`w-full h-8 ${className}`}
      viewBox="0 0 1200 32"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="sadu-band" width="64" height="32" patternUnits="userSpaceOnUse">
          <rect width="64" height="32" fill="none" />
          <path d="M0 16L16 4L32 16L16 28Z" stroke="#C8A45D" strokeWidth="1.4" strokeOpacity="0.55" />
          <path d="M32 16L48 4L64 16L48 28Z" stroke="#77AC90" strokeWidth="1.4" strokeOpacity="0.45" />
          <rect x="13" y="13" width="6" height="6" transform="rotate(45 16 16)" fill="#C8A45D" fillOpacity="0.55" />
          <rect x="45" y="13" width="6" height="6" transform="rotate(45 48 16)" fill="#77AC90" fillOpacity="0.45" />
          <line x1="0" y1="2" x2="64" y2="2" stroke="#C8A45D" strokeWidth="1" strokeOpacity="0.35" />
          <line x1="0" y1="30" x2="64" y2="30" stroke="#C8A45D" strokeWidth="1" strokeOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="1200" height="32" fill="url(#sadu-band)" />
    </svg>
  );
}

export function PillarMotifPattern({
  type,
  accentHex,
}: {
  type: CulturalPillar['patternType'];
  accentHex: string;
}) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-18"
      viewBox="0 0 280 200"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {type === 'diamonds' && (
        <g stroke={accentHex} strokeWidth="1.2">
          <path d="M220 20L250 50L220 80L190 50Z" />
          <path d="M220 34L236 50L220 66L204 50Z" />
          <path d="M250 110L275 135L250 160L225 135Z" />
          <circle cx="220" cy="50" r="3" fill={accentHex} />
        </g>
      )}
      {type === 'chevrons' && (
        <g stroke={accentHex} strokeWidth="1.4">
          <path d="M180 35L210 15L240 35L270 15" />
          <path d="M180 55L210 35L240 55L270 35" />
          <path d="M180 75L210 55L240 75L270 55" />
          <path d="M195 155L225 135L255 155" />
        </g>
      )}
      {type === 'sunburst' && (
        <g stroke={accentHex} strokeWidth="1.2">
          <circle cx="235" cy="55" r="24" strokeDasharray="4 4" />
          <circle cx="235" cy="55" r="12" />
          <path d="M235 18V28M235 82V92M198 55H208M262 55H272M209 29L216 36M254 74L261 81M261 29L254 36M216 74L209 81" />
        </g>
      )}
      {type === 'arches' && (
        <g stroke={accentHex} strokeWidth="1.3">
          <path d="M195 90V55C195 36 210 22 228 22C246 22 261 36 261 55V90" />
          <path d="M207 90V57C207 44 216 34 228 34C240 34 249 44 249 57V90" />
          <polygon points="228,46 234,54 228,62 222,54" fill={accentHex} fillOpacity="0.4" />
        </g>
      )}
      {type === 'palms' && (
        <g stroke={accentHex} strokeWidth="1.3" strokeLinecap="round">
          <path d="M230 105C230 80 232 58 235 38" />
          <path d="M235 38C215 32 198 40 190 54" />
          <path d="M235 38C252 30 266 38 274 52" />
          <path d="M235 45C216 46 202 58 196 72" />
          <path d="M235 45C254 46 266 56 272 70" />
        </g>
      )}
      {type === 'peaks' && (
        <g stroke={accentHex} strokeWidth="1.4">
          <path d="M175 110L215 45L245 85L265 55L290 110" />
          <path d="M190 130L225 80L260 130" opacity="0.6" />
          <circle cx="215" cy="30" r="3" fill={accentHex} />
        </g>
      )}
    </svg>
  );
}
