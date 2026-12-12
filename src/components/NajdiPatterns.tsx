import { useId } from 'react';
import type { CulturalPillar } from '../data/heritageData';

export type HeritagePatternType = CulturalPillar['patternType'] | 'royal-emerald';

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
  opacityClass = 'opacity-30',
}: {
  type: HeritagePatternType;
  accentHex: string;
  opacityClass?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const patId = `pat-${type}-${uid}`;

  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${opacityClass}`}
      viewBox="0 0 360 240"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* 1. Turquoise Column: Dallah & Finjal Diamond Lattice */}
        {type === 'diamonds' && (
          <pattern id={patId} width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill="#005E5D" fillOpacity="0.22" />
            <path d="M24 2 L46 24 L24 46 L2 24 Z" stroke={accentHex} strokeWidth="1.2" strokeOpacity="0.55" />
            <path d="M24 11 L37 24 L24 37 L11 24 Z" stroke={accentHex} strokeWidth="1" strokeOpacity="0.45" />
            <rect x="20" y="20" width="8" height="8" transform="rotate(45 24 24)" fill={accentHex} fillOpacity="0.45" />
            <circle cx="0" cy="0" r="3" fill={accentHex} fillOpacity="0.35" />
            <circle cx="48" cy="0" r="3" fill={accentHex} fillOpacity="0.35" />
            <circle cx="0" cy="48" r="3" fill={accentHex} fillOpacity="0.35" />
            <circle cx="48" cy="48" r="3" fill={accentHex} fillOpacity="0.35" />
          </pattern>
        )}

        {/* 2. Lavender Column: Quilted Sadu Interlocking Diamonds */}
        {type === 'chevrons' && (
          <pattern id={patId} width="44" height="44" patternUnits="userSpaceOnUse">
            <rect width="44" height="44" fill="#3B2F70" fillOpacity="0.22" />
            <path d="M0 22 L22 0 L44 22 L22 44 Z" fill={accentHex} fillOpacity="0.14" stroke={accentHex} strokeWidth="1.1" strokeOpacity="0.55" />
            <path d="M10 22 L22 10 L34 22 L22 34 Z" fill={accentHex} fillOpacity="0.22" />
            <polygon points="0,0 8,0 0,8" fill={accentHex} fillOpacity="0.35" />
            <polygon points="44,0 36,0 44,8" fill={accentHex} fillOpacity="0.35" />
            <polygon points="0,44 8,44 0,36" fill={accentHex} fillOpacity="0.35" />
            <polygon points="44,44 36,44 44,36" fill={accentHex} fillOpacity="0.35" />
          </pattern>
        )}

        {/* 3. Mustard Column: Concentric Dotted Sunburst Medallions */}
        {type === 'sunburst' && (
          <pattern id={patId} width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#4C3709" fillOpacity="0.24" />
            <rect x="4" y="4" width="52" height="52" stroke={accentHex} strokeWidth="0.9" strokeOpacity="0.35" strokeDasharray="3 3" />
            <circle cx="30" cy="30" r="21" stroke={accentHex} strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="2 3" />
            <circle cx="30" cy="30" r="13" stroke={accentHex} strokeWidth="1.1" strokeOpacity="0.55" strokeDasharray="2 2" />
            <circle cx="30" cy="30" r="5" fill={accentHex} fillOpacity="0.5" />
            <path d="M30 4 V11 M30 49 V56 M4 30 H11 M49 30 H56" stroke={accentHex} strokeWidth="1.3" strokeOpacity="0.45" />
          </pattern>
        )}

        {/* 4. Terracotta Column: Stepped Shurfat Triangles & Weave Stripes */}
        {type === 'arches' && (
          <pattern id={patId} width="56" height="48" patternUnits="userSpaceOnUse">
            <rect width="56" height="48" fill="#762214" fillOpacity="0.22" />
            <polygon points="0,24 14,6 28,24" fill={accentHex} fillOpacity="0.28" />
            <polygon points="28,24 42,6 56,24" fill={accentHex} fillOpacity="0.18" stroke={accentHex} strokeWidth="1" strokeOpacity="0.45" />
            <path d="M0 36 H56 M0 44 H56" stroke={accentHex} strokeWidth="1" strokeOpacity="0.38" strokeDasharray="6 3" />
            <polygon points="10,40 16,33 22,40 16,47" fill={accentHex} fillOpacity="0.35" />
            <polygon points="38,40 44,33 50,40 44,47" fill={accentHex} fillOpacity="0.35" />
          </pattern>
        )}

        {/* 5. Heritage Green Column: 8-Pointed Star Rosettes & Sadu Triangles */}
        {type === 'palms' && (
          <pattern id={patId} width="52" height="52" patternUnits="userSpaceOnUse">
            <rect width="52" height="52" fill="#234F0B" fillOpacity="0.25" />
            <path d="M26 6 L30 22 L46 26 L30 30 L26 46 L22 30 L6 26 L22 22 Z" fill={accentHex} fillOpacity="0.34" />
            <path d="M12 12 L22 22 M40 12 L30 22 M12 40 L22 30 M40 40 L30 30" stroke={accentHex} strokeWidth="1.5" strokeOpacity="0.45" strokeLinecap="round" />
            <polygon points="0,0 10,0 0,10" fill={accentHex} fillOpacity="0.25" />
            <polygon points="52,0 42,0 52,10" fill={accentHex} fillOpacity="0.25" />
            <polygon points="0,52 10,52 0,42" fill={accentHex} fillOpacity="0.25" />
            <polygon points="52,52 42,52 52,42" fill={accentHex} fillOpacity="0.25" />
          </pattern>
        )}

        {/* 6. Burgundy Column: Stepped Concentric Diamonds & Rose/Green Stitch */}
        {type === 'peaks' && (
          <pattern id={patId} width="52" height="52" patternUnits="userSpaceOnUse">
            <rect width="52" height="52" fill="#630829" fillOpacity="0.24" />
            <path d="M26 4 L48 26 L26 48 L4 26 Z" stroke={accentHex} strokeWidth="1.3" strokeOpacity="0.55" />
            <path d="M26 12 L40 26 L26 40 L12 26 Z" fill={accentHex} fillOpacity="0.24" stroke="#85C45F" strokeWidth="0.9" strokeOpacity="0.45" />
            <rect x="22" y="22" width="8" height="8" transform="rotate(45 26 26)" fill={accentHex} fillOpacity="0.5" />
            <rect x="0" y="0" width="6" height="6" fill={accentHex} fillOpacity="0.28" />
            <rect x="46" y="46" width="6" height="6" fill={accentHex} fillOpacity="0.28" />
          </pattern>
        )}

        {/* 7. Royal Emerald (History / Diriyah): Najdi Arches & Golden Shurfat */}
        {type === 'royal-emerald' && (
          <pattern id={patId} width="64" height="56" patternUnits="userSpaceOnUse">
            <rect width="64" height="56" fill="#002819" fillOpacity="0.25" />
            <path d="M12 52 V28 C12 16 20 10 32 10 C44 10 52 16 52 28 V52" stroke={accentHex} strokeWidth="1.2" strokeOpacity="0.45" />
            <polygon points="32,18 38,26 32,34 26,26" fill={accentHex} fillOpacity="0.32" />
            <polygon points="0,56 8,44 16,56" fill={accentHex} fillOpacity="0.25" />
            <polygon points="48,56 56,44 64,56" fill={accentHex} fillOpacity="0.25" />
          </pattern>
        )}
      </defs>

      {/* Full-field Woven Heritage Tile */}
      <rect width="360" height="240" fill={`url(#${patId})`} />

      {/* Focal Emblem Vignette on the RTL End (Left side) inspired by the Top Square of Each Strip */}
      {type === 'diamonds' && (
        <g transform="translate(36, 46)" opacity="0.55">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#005252" fillOpacity="0.4" />
          {/* Dallah + 2 Finjals */}
          <path d="M44 26 C44 20 52 20 52 26 L55 38 C64 44 65 64 56 74 H40 C31 64 32 44 41 38 Z" fill={accentHex} />
          <path d="M39 42 C28 38 22 31 18 28 C21 38 28 46 37 50" stroke={accentHex} strokeWidth="3" strokeLinecap="round" />
          <path d="M56 38 C68 38 69 62 56 64" stroke={accentHex} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M22 64 H32 L30 74 H24 Z" fill={accentHex} />
          <path d="M64 64 H74 L72 74 H66 Z" fill={accentHex} />
        </g>
      )}

      {type === 'chevrons' && (
        <g transform="translate(36, 46)" opacity="0.52">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#3B2F70" fillOpacity="0.45" />
          {/* Dallah + Mabkhara */}
          <path d="M34 22 C34 16 44 16 44 22 L47 36 C56 42 57 65 48 76 H30 C21 65 22 42 31 36 Z" fill={accentHex} />
          <path d="M47 36 C60 36 62 60 48 63" stroke={accentHex} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M29 40 C20 35 15 29 12 26 C15 36 20 44 28 48" stroke={accentHex} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M63 54 H79 L75 64 L78 76 H64 L67 64 Z" fill={accentHex} />
        </g>
      )}

      {type === 'sunburst' && (
        <g transform="translate(83, 93)" opacity="0.55">
          <rect x="-47" y="-47" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#4C3709" fillOpacity="0.42" />
          <circle cx="0" cy="0" r="32" stroke={accentHex} strokeWidth="2" strokeDasharray="3 4" />
          <circle cx="0" cy="0" r="22" stroke={accentHex} strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="12" stroke={accentHex} strokeWidth="2" />
          <circle cx="0" cy="0" r="5" fill={accentHex} />
        </g>
      )}

      {type === 'arches' && (
        <g transform="translate(36, 46)" opacity="0.52">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#762214" fillOpacity="0.42" />
          {/* Carved Najdi Door + Shurfat */}
          <rect x="14" y="18" width="32" height="58" stroke={accentHex} strokeWidth="2" />
          <line x1="30" y1="18" x2="30" y2="76" stroke={accentHex} strokeWidth="1.6" />
          <line x1="14" y1="36" x2="46" y2="36" stroke={accentHex} strokeWidth="1.5" />
          <line x1="14" y1="54" x2="46" y2="54" stroke={accentHex} strokeWidth="1.5" />
          <polygon points="56,34 70,18 84,34" fill={accentHex} fillOpacity="0.6" />
          <polygon points="56,64 70,48 84,64" fill={accentHex} fillOpacity="0.6" />
        </g>
      )}

      {type === 'palms' && (
        <g transform="translate(36, 46)" opacity="0.58">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#234F0B" fillOpacity="0.5" />
          {/* Miniature Reference Tree of Life Silhouette */}
          <path
            d="M35 80 C41 78 44 73 45 64 V44 C38 47 30 49 22 47 C29 44 36 42 44 39 C36 36 30 32 25 26 C32 29 39 33 45 35 C44 29 43 24 41 19 C44 23 46 28 47 33 C48 28 50 23 53 19 C51 24 50 29 49 35 C55 33 62 29 69 26 C64 32 58 36 50 39 C58 42 65 44 72 47 C64 49 56 47 49 44 V64 C50 73 53 78 59 80 H35 Z"
            fill={accentHex}
          />
          <ellipse cx="47" cy="20" rx="3" ry="6" fill={accentHex} />
        </g>
      )}

      {type === 'peaks' && (
        <g transform="translate(36, 46)" opacity="0.55">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#630829" fillOpacity="0.45" />
          <path d="M47 10 L84 47 L47 84 L10 47 Z" stroke={accentHex} strokeWidth="2.2" />
          <path d="M47 22 L72 47 L47 72 L22 47 Z" stroke="#85C45F" strokeWidth="1.8" fill={accentHex} fillOpacity="0.22" />
          <path d="M47 34 L60 47 L47 60 L34 47 Z" fill={accentHex} />
        </g>
      )}

      {type === 'royal-emerald' && (
        <g transform="translate(36, 46)" opacity="0.48">
          <rect x="0" y="0" width="94" height="94" rx="4" stroke={accentHex} strokeWidth="1.5" fill="#002819" fillOpacity="0.45" />
          <path d="M20 78 V44 C20 26 32 18 47 18 C62 18 74 26 74 44 V78" stroke={accentHex} strokeWidth="2" />
          <path d="M31 78 V48 C31 35 38 29 47 29 C56 29 63 35 63 48 V78" stroke={accentHex} strokeWidth="1.4" />
          <polygon points="47,36 54,46 47,56 40,46" fill={accentHex} />
        </g>
      )}
    </svg>
  );
}
