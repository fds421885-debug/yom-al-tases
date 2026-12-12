export type HeritageArtworkKind =
  | 'masmak-1902'
  | 'hejaz-rawashin'
  | 'ahsa-oasis'
  | 'asir-alqatt'
  | 'north-sadu'
  | 'bisht-mirdon'
  | 'sadu-dallah';

interface HeritageArtworkProps {
  kind: HeritageArtworkKind;
  title?: string;
  className?: string;
}

export function HeritageArtwork({ kind, title, className = 'w-full h-full' }: HeritageArtworkProps) {
  switch (kind) {
    case 'masmak-1902':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'عمارة الرياض الحصينة 1902م'}>
          <defs>
            <linearGradient id="masmakSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#002819" />
              <stop offset="55%" stopColor="#5C3D2E" />
              <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#masmakSky)" />
          <circle cx="485" cy="92" r="34" fill="#FDD589" fillOpacity="0.22" />
          <circle cx="485" cy="92" r="20" fill="#C8A45D" fillOpacity="0.5" />
          {/* Mud Fortress Towers & Battlements */}
          <path d="M50 340 L72 130 L132 130 L152 340 Z" fill="#8C5E3C" stroke="#C8A45D" strokeWidth="2" />
          <path d="M448 340 L468 130 L528 130 L550 340 Z" fill="#8C5E3C" stroke="#C8A45D" strokeWidth="2" />
          <rect x="132" y="178" width="336" height="162" fill="#70492D" stroke="#C8A45D" strokeWidth="2" />
          {/* Shurfat (Sawtooth parapet) */}
          <path
            d="M132 178 L148 158 L164 178 L180 158 L196 178 L212 158 L228 178 L244 158 L260 178 L276 158 L292 178 L308 158 L324 178 L340 158 L356 178 L372 158 L388 178 L404 158 L420 178 L436 158 L452 178 L468 158"
            fill="#8C5E3C"
            stroke="#C8A45D"
            strokeWidth="1.5"
          />
          {/* Central Gate & Palm Silhouette */}
          <rect x="266" y="232" width="68" height="108" rx="4" fill="#3B2314" stroke="#C8A45D" strokeWidth="2.5" />
          <line x1="300" y1="232" x2="300" y2="340" stroke="#C8A45D" strokeWidth="1.8" />
          <circle cx="284" cy="285" r="3.5" fill="#C8A45D" />
          <circle cx="316" cy="285" r="3.5" fill="#C8A45D" />
          {/* Triangular Najdi Furjat */}
          {[175, 215, 385, 425].map((x) => (
            <polygon key={x} points={`${x},222 ${x - 8},238 ${x + 8},238`} fill="#002819" stroke="#C8A45D" strokeWidth="1" />
          ))}
          <rect x="0" y="338" width="600" height="62" fill="#002819" />
          <text x="300" y="376" textAnchor="middle" fill="#C8A45D" fontSize="15" fontWeight="700">
            استرداد الرياض · 1319هـ / 1902م
          </text>
        </svg>
      );

    case 'hejaz-rawashin':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'الرواشين الحجازية'}>
          <rect width="600" height="400" fill="#FAF3E6" />
          <rect x="70" y="34" width="460" height="332" rx="10" fill="#EFE4D2" stroke="#C8A45D" strokeWidth="3" />
          {/* Coral stone facade lines */}
          {[96, 152, 208, 264, 320].map((y) => (
            <line key={y} x1="70" y1={y} x2="530" y2={y} stroke="#D5C4AC" strokeWidth="1.5" />
          ))}
          {/* Three Carved Rawashin Bays */}
          {[120, 245, 370].map((x, idx) => (
            <g key={x}>
              <rect x={x} y={idx === 1 ? 68 : 96} width="110" height={idx === 1 ? 235 : 190} rx="6" fill="#5C3D2E" stroke="#C8A45D" strokeWidth="2.5" />
              <rect x={x + 12} y={idx === 1 ? 82 : 110} width="86" height="60" rx="3" fill="#775A1A" stroke="#FDD589" strokeWidth="1.2" />
              {/* Lattice lines */}
              <path
                d={`M${x + 12} ${idx === 1 ? 112 : 140} H${x + 98} M${x + 55} ${idx === 1 ? 82 : 110} V${idx === 1 ? 142 : 170}`}
                stroke="#C8A45D"
                strokeWidth="1.5"
              />
              <rect x={x + 16} y={idx === 1 ? 158 : 184} width="78" height="72" fill="#3C2418" stroke="#C8A45D" strokeWidth="1.2" />
              <circle cx={x + 55} cy={idx === 1 ? 194 : 220} r="14" fill="none" stroke="#C8A45D" strokeWidth="1.5" />
            </g>
          ))}
          <rect x="70" y="330" width="460" height="36" fill="#002819" />
          <text x="300" y="353" textAnchor="middle" fill="#C8A45D" fontSize="14" fontWeight="700">
            جدة التاريخية — العمارة البحرية والرواشين
          </text>
        </svg>
      );

    case 'ahsa-oasis':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'واحة الأحساء'}>
          <defs>
            <linearGradient id="ahsaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00696C" />
              <stop offset="100%" stopColor="#002819" />
            </linearGradient>
          </defs>
          <rect width="600" height="400" fill="url(#ahsaSky)" />
          {/* Water Spring Pool */}
          <ellipse cx="300" cy="318" rx="220" ry="42" fill="#6FF6FA" fillOpacity="0.24" stroke="#6FF6FA" strokeOpacity="0.55" strokeWidth="2" />
          {/* Plaster Arches Arcade */}
          <rect x="85" y="130" width="430" height="165" rx="8" fill="#E8DFCE" stroke="#C8A45D" strokeWidth="2.5" />
          {[118, 218, 318, 418].map((x) => (
            <path key={x} d={`M${x} 295 V195 C${x} 162 ${x + 64} 162 ${x + 64} 195 V295 Z`} fill="#06402B" stroke="#C8A45D" strokeWidth="2" />
          ))}
          {/* Palm Trees */}
          {[95, 505].map((x) => (
            <g key={x}>
              <line x1={x} y1="295" x2={x} y2="105" stroke="#5C3D2E" strokeWidth="9" strokeLinecap="round" />
              <path d={`M${x} 108 C${x - 45} 92 ${x - 62} 118 ${x - 68} 138`} stroke="#77AC90" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d={`M${x} 108 C${x + 45} 92 ${x + 62} 118 ${x + 68} 138`} stroke="#77AC90" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d={`M${x} 108 C${x - 24} 75 ${x - 46} 78 ${x - 58} 96`} stroke="#C8A45D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d={`M${x} 108 C${x + 24} 75 ${x + 46} 78 ${x + 58} 96`} stroke="#C8A45D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>
          ))}
          <text x="300" y="372" textAnchor="middle" fill="#FFF9EE" fontSize="14" fontWeight="700">
            واحة الأحساء — أكبر واحة نخيل في العالم (اليونسكو 2018م)
          </text>
        </svg>
      );

    case 'asir-alqatt':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'فن القط العسيري'}>
          <rect width="600" height="400" fill="#FFF9EE" />
          <rect x="24" y="24" width="552" height="352" rx="12" fill="#FFFFFF" stroke="#C8A45D" strokeWidth="3" />
          {/* Upper Band of Al-Qatt Al-Asiri */}
          <rect x="44" y="44" width="512" height="72" fill="#002819" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const x = 44 + i * 64;
            return (
              <g key={i}>
                <polygon points={`${x},116 ${x + 32},52 ${x + 64},116`} fill={i % 2 === 0 ? '#A23E26' : '#00696C'} />
                <polygon points={`${x + 14},116 ${x + 32},78 ${x + 50},116`} fill="#FDD589" />
                <circle cx={x + 32} cy="66" r="4" fill="#FFFFFF" />
              </g>
            );
          })}
          {/* Middle Geometric Combs & Dots */}
          <rect x="44" y="132" width="512" height="128" fill="#FAF3E6" stroke="#1E1B14" strokeWidth="2" />
          {[80, 190, 300, 410, 520].map((cx, i) => (
            <g key={cx}>
              <polygon
                points={`${cx},146 ${cx + 38},196 ${cx},246 ${cx - 38},196`}
                fill={i % 2 === 0 ? '#AA2F56' : '#366B00'}
                stroke="#1E1B14"
                strokeWidth="2"
              />
              <polygon points={`${cx},168 ${cx + 20},196 ${cx},224 ${cx - 20},196`} fill="#FFF9EE" />
              <circle cx={cx} cy="196" r="6" fill="#C8A45D" />
            </g>
          ))}
          {/* Lower Foundation Band */}
          <rect x="44" y="276" width="512" height="44" fill="#A23E26" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
            <rect key={i} x={56 + i * 42} y="286" width="22" height="24" fill={i % 2 === 0 ? '#FFF9EE' : '#002819'} />
          ))}
          <text x="300" y="355" textAnchor="middle" fill="#002819" fontSize="14" fontWeight="700">
            فن القط العسيري — زخارف جدارية تراثية (اليونسكو 2017م)
          </text>
        </svg>
      );

    case 'north-sadu':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'نسيج السدو وشمال المملكة'}>
          <rect width="600" height="400" fill="#1E1B14" />
          {/* Sadu Horizontal Bands */}
          <rect x="30" y="36" width="540" height="42" fill="#A23E26" />
          <rect x="30" y="88" width="540" height="92" fill="#FFF9EE" />
          <rect x="30" y="190" width="540" height="42" fill="#002819" />
          <rect x="30" y="242" width="540" height="68" fill="#6450A5" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const x = 45 + i * 58;
            return (
              <g key={i}>
                <polygon points={`${x},134 ${x + 24},98 ${x + 48},134 ${x + 24},170`} fill="#1E1B14" />
                <polygon points={`${x + 12},134 ${x + 24},114 ${x + 36},134 ${x + 24},154`} fill="#C8A45D" />
                <polygon points={`${x},276 ${x + 24},250 ${x + 48},276`} fill="#FDD589" />
              </g>
            );
          })}
          <text x="300" y="356" textAnchor="middle" fill="#C8A45D" fontSize="15" fontWeight="700">
            نسيج السدو الأصيل وبيوت الشعر في الشمال
          </text>
        </svg>
      );

    case 'bisht-mirdon':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'البشت والمرودن السعودي'}>
          <rect width="600" height="400" fill="#06402B" />
          <rect x="20" y="20" width="560" height="360" rx="12" fill="none" stroke="#C8A45D" strokeWidth="2" strokeDasharray="8 5" />
          {/* Mirdon wide-sleeved tunic silhouette */}
          <path d="M180 120 L105 220 L145 245 L195 190 V315 H405 V190 L455 245 L495 220 L420 120 L345 100 H255 Z" fill="#FFF9EE" stroke="#C8A45D" strokeWidth="2.5" />
          {/* Bisht / Mashlah dark cape with golden zari trim */}
          <path d="M225 100 L165 135 V320 H255 V125 H345 V320 H435 V135 L375 100 Z" fill="#1E1B14" stroke="#C8A45D" strokeWidth="2.5" />
          <path d="M255 104 V320 M345 104 V320 M248 104 H352" stroke="#FDD589" strokeWidth="5" />
          <circle cx="300" cy="148" r="14" fill="none" stroke="#C8A45D" strokeWidth="2" />
          <text x="300" y="356" textAnchor="middle" fill="#FDD589" fontSize="15" fontWeight="700">
            الثوب المرودن والمشلح (البشت) المطرّز بالزري
          </text>
        </svg>
      );

    case 'sadu-dallah':
      return (
        <svg viewBox="0 0 600 400" className={className} role="img" aria-label={title || 'الدلة ونسيج السدو'}>
          <rect width="600" height="400" fill="#5C3D2E" />
          {/* Sadu Carpet Base */}
          <rect x="55" y="255" width="490" height="82" rx="8" fill="#A23E26" stroke="#C8A45D" strokeWidth="2.5" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <polygon
              key={i}
              points={`${90 + i * 68},296 ${115 + i * 68},266 ${140 + i * 68},296 ${115 + i * 68},326`}
              fill={i % 2 === 0 ? '#FFF9EE' : '#002819'}
            />
          ))}
          {/* Brass Dallah Silhouette */}
          <path
            d="M270 112 C270 92 315 92 315 112 L322 142 C348 158 352 215 330 245 H258 C236 215 240 158 266 142 Z"
            fill="#C8A45D"
            stroke="#FDD589"
            strokeWidth="2.5"
          />
          <polygon points="292,70 302,94 282,94" fill="#FDD589" />
          {/* Curved Spout */}
          <path d="M262 152 C220 135 202 108 188 102 C194 128 220 158 252 178" fill="none" stroke="#C8A45D" strokeWidth="7" strokeLinecap="round" />
          {/* Handle */}
          <path d="M322 135 C372 135 376 218 332 222" fill="none" stroke="#C8A45D" strokeWidth="6" strokeLinecap="round" />
          {/* Finjal Cup */}
          <path d="M392 208 H428 L420 242 H400 Z" fill="#FFF9EE" stroke="#C8A45D" strokeWidth="2" />
          <text x="300" y="370" textAnchor="middle" fill="#FFF9EE" fontSize="14" fontWeight="700">
            الدلة والفنجال ونسيج السدو — رمز الضيافة السعودية
          </text>
        </svg>
      );
  }
}

export function PastLifeVillageScene() {
  return (
    <svg
      viewBox="0 0 960 540"
      className="w-full h-[300px] sm:h-[440px] lg:h-[500px] object-cover select-none"
      role="img"
      aria-label="مشهد تفاعلي ثنائي الأبعاد للقرية النجدية القديمة"
    >
      <defs>
        <linearGradient id="villageSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#002819" />
          <stop offset="48%" stopColor="#06402B" />
          <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.48" />
        </linearGradient>
        <linearGradient id="sandGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7BC88" />
          <stop offset="100%" stopColor="#B89352" />
        </linearGradient>
      </defs>

      {/* Sky & Golden Desert Horizon */}
      <rect width="960" height="540" fill="url(#villageSky)" />
      <circle cx="190" cy="110" r="46" fill="#FDD589" fillOpacity="0.24" />
      <circle cx="190" cy="110" r="24" fill="#FDD589" fillOpacity="0.58" />

      {/* Courtyard Ground */}
      <path d="M0 320 Q480 295 960 320 L960 540 L0 540 Z" fill="url(#sandGround)" />

      {/* Background Palm Grove */}
      {[90, 155, 815, 885].map((px) => (
        <g key={px}>
          <path d={`M${px} 330 Q${px + 6} 230 ${px} 150`} stroke="#5C3D2E" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d={`M${px} 152 C${px - 52} 136 ${px - 70} 165 ${px - 75} 186`} stroke="#0E6B47" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d={`M${px} 152 C${px + 52} 136 ${px + 70} 165 ${px + 75} 186`} stroke="#0E6B47" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d={`M${px} 152 C${px - 28} 118 ${px - 54} 118 ${px - 65} 136`} stroke="#77AC90" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d={`M${px} 152 C${px + 28} 118 ${px + 54} 118 ${px + 65} 136`} stroke="#77AC90" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* Najdi Mud House & Tower (House Hotspot Center-Back) */}
      <g>
        <rect x="285" y="132" width="245" height="190" fill="#A67C52" stroke="#5C3D2E" strokeWidth="2.5" />
        <path d="M510 322 L530 110 L625 110 L648 322 Z" fill="#8C6239" stroke="#5C3D2E" strokeWidth="2.5" />
        {/* Shurfat */}
        <path
          d="M285 132 L301 116 L317 132 L333 116 L349 132 L365 116 L381 132 L397 116 L413 132 L429 116 L445 132 L461 116 L477 132 L493 116 L509 132"
          fill="#A67C52"
          stroke="#5C3D2E"
          strokeWidth="1.5"
        />
        {/* Triangular Furjat Vents */}
        {[320, 355, 390, 425, 460, 565, 595].map((vx) => (
          <polygon key={vx} points={`${vx},168 ${vx - 7},183 ${vx + 7},183`} fill="#1E1B14" />
        ))}
        {/* Carved Najdi Wooden Door */}
        <rect x="380" y="232" width="52" height="90" fill="#4A2E1B" stroke="#FDD589" strokeWidth="2" />
        <line x1="406" y1="232" x2="406" y2="322" stroke="#C8A45D" strokeWidth="1.5" />
      </g>

      {/* Old Souq Stalls (Left/Right side) */}
      <g>
        <rect x="650" y="245" width="215" height="95" fill="#7D5636" stroke="#5C3D2E" strokeWidth="2" />
        <polygon points="640,245 875,245 855,212 660,212" fill="#C8A45D" stroke="#5C3D2E" strokeWidth="2" />
        {/* Date & Spice baskets */}
        <ellipse cx="695" cy="340" rx="22" ry="11" fill="#A23E26" />
        <ellipse cx="748" cy="342" rx="22" ry="11" fill="#775A1A" />
        <ellipse cx="802" cy="340" rx="22" ry="11" fill="#00696C" />
      </g>

      {/* Weaving Loom & Crafts (Bottom-Left Foreground in RTL) */}
      <g>
        <rect x="85" y="340" width="160" height="82" rx="6" fill="#5C3D2E" stroke="#C8A45D" strokeWidth="2" />
        <rect x="98" y="352" width="134" height="58" fill="#A23E26" />
        <path d="M110 381 L130 362 L150 381 L130 400 Z M155 381 L175 362 L195 381 L175 400 Z M200 381 L220 362 L232 381 L220 400 Z" fill="#FFF9EE" />
      </g>

      {/* Open Majlis Carpet & Coffee Hearth (Center-Front) */}
      <g>
        <polygon points="340,390 610,390 650,470 300,470" fill="#AA2F56" stroke="#C8A45D" strokeWidth="2.5" />
        <polygon points="365,405 585,405 612,455 338,455" fill="#002819" stroke="#FDD589" strokeWidth="1.5" />
        {/* Brass Dallah & Ember Hearth */}
        <circle cx="520" cy="430" r="18" fill="#A23E26" stroke="#FDD589" strokeWidth="2" />
        <path d="M512 426 L516 404 L526 404 L530 426 Z" fill="#C8A45D" />
        <ellipse cx="478" cy="432" rx="7" ry="5" fill="#FFF9EE" />
        <ellipse cx="494" cy="435" rx="7" ry="5" fill="#FFF9EE" />
      </g>

      {/* Everyday Tools (Stone Quern & Water Skin near tower) */}
      <g>
        <circle cx="170" cy="285" r="24" fill="#6E655B" stroke="#C8A45D" strokeWidth="2" />
        <circle cx="170" cy="285" r="5" fill="#1E1B14" />
        <rect x="212" y="255" width="20" height="36" rx="4" fill="#C8A45D" stroke="#5C3D2E" strokeWidth="2" />
      </g>
    </svg>
  );
}
