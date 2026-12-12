import { motion } from 'motion/react';

interface TreeOfLifeSvgProps {
  size?: number;
  variant?: 'emblem' | 'mini';
  animateDraw?: boolean;
  className?: string;
}

export function TreeOfLifeSvg({
  size = 220,
  variant = 'emblem',
  animateDraw = false,
  className = '',
}: TreeOfLifeSvgProps) {
  if (variant === 'mini') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect x="2" y="2" width="60" height="60" rx="8" fill="#529B2B" stroke="#C8A45D" strokeWidth="1.5" />
        <rect x="7" y="7" width="50" height="50" rx="4" fill="#2E6714" stroke="#B9E87C" strokeWidth="1.2" />
        {/* Flared Trunk & Flowing Canopy matching reference Tree of Life */}
        <path
          d="M23 53C27 51 29.5 47 30 40V27C25.5 29 20.5 31 15 29.5C19 27.5 24 26 29.5 24C24.5 22 20 19.5 17 15.5C21.5 17.5 26 20 30.5 21.5C30 18 29 14.5 27.5 11.5C30 13.5 31.5 16.5 32 19.5C32.5 16.5 34 13.5 36.5 11.5C35 14.5 34 18 33.5 21.5C38 20 42.5 17.5 47 15.5C44 19.5 39.5 22 34.5 24C40 26 45 27.5 49 29.5C43.5 31 38.5 29 34 27V40C34.5 47 37 51 41 53H23Z"
          fill="#B9E87C"
        />
        {/* Crown Almond Leaves */}
        <ellipse cx="32" cy="12.5" rx="2.6" ry="5" fill="#B9E87C" />
        <ellipse cx="22.5" cy="14" rx="4" ry="2.2" transform="rotate(-24 22.5 14)" fill="#B9E87C" />
        <ellipse cx="41.5" cy="14" rx="4" ry="2.2" transform="rotate(24 41.5 14)" fill="#B9E87C" />
        <ellipse cx="14.5" cy="22" rx="4.2" ry="2.2" transform="rotate(-14 14.5 22)" fill="#B9E87C" />
        <ellipse cx="49.5" cy="22" rx="4.2" ry="2.2" transform="rotate(14 49.5 22)" fill="#B9E87C" />
      </svg>
    );
  }

  const branchTransition = (delay: number) => ({
    duration: 0.75,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  });

  // 8 geometric mosaic border tiles matching Column 5 green reference frame
  const topBottomTiles = [32, 56, 80, 104, 128, 152];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label="زخرفة فنية لشجرة الحياة مستوحاة من اللوحة التراثية الخضراء"
      className={className}
    >
      {/* Outer Bright Heritage Green Mosaic Border (Column 5 Reference) */}
      <rect x="4" y="4" width="192" height="192" rx="10" fill="#549D2C" stroke="#C8A45D" strokeWidth="2" />

      {/* Sadu Woven Geometric Border Band */}
      <g opacity="0.9">
        {/* Corner Mosaic Squares */}
        {[
          [8, 8],
          [168, 8],
          [8, 168],
          [168, 168],
        ].map(([x, y], idx) => (
          <g key={idx} transform={`translate(${x}, ${y})`}>
            <rect width="24" height="24" fill="#326C16" stroke="#B9E87C" strokeWidth="1" />
            <path d="M0 12L12 0L24 12L12 24Z" fill="#B9E87C" fillOpacity="0.65" />
            <rect x="8" y="8" width="8" height="8" fill="#2A5E12" />
          </g>
        ))}

        {/* Top & Bottom Diagonal Sadu Tiles */}
        {topBottomTiles.map((x) => (
          <g key={`tb-${x}`}>
            <rect x={x} y="8" width="20" height="24" fill="#39781A" stroke="#B9E87C" strokeWidth="0.7" />
            <polygon points={`${x},32 ${x + 10},12 ${x + 20},32`} fill="#B9E87C" fillOpacity="0.55" />
            <polygon points={`${x + 4},8 ${x + 10},20 ${x + 16},8`} fill="#B9E87C" fillOpacity="0.4" />

            <rect x={x} y="168" width="20" height="24" fill="#39781A" stroke="#B9E87C" strokeWidth="0.7" />
            <polygon points={`${x},168 ${x + 10},188 ${x + 20},168`} fill="#B9E87C" fillOpacity="0.55" />
            <polygon points={`${x + 4},192 ${x + 10},180 ${x + 16},192`} fill="#B9E87C" fillOpacity="0.4" />
          </g>
        ))}

        {/* Left & Right Diagonal Sadu Tiles */}
        {topBottomTiles.map((y) => (
          <g key={`lr-${y}`}>
            <rect x="8" y={y} width="24" height="20" fill="#39781A" stroke="#B9E87C" strokeWidth="0.7" />
            <polygon points={`32,${y} 12,${y + 10} 32,${y + 20}`} fill="#B9E87C" fillOpacity="0.55" />

            <rect x="168" y={y} width="24" height="20" fill="#39781A" stroke="#B9E87C" strokeWidth="0.7" />
            <polygon points={`168,${y} 188,${y + 10} 168,${y + 20}`} fill="#B9E87C" fillOpacity="0.55" />
          </g>
        ))}
      </g>

      {/* Deep Forest Green Inner Panel */}
      <rect x="32" y="32" width="136" height="136" rx="3" fill="#2E6714" stroke="#B9E87C" strokeWidth="1.4" />

      {/* Tiny Geometric Star Accents in the Canopy Field (matching Column 5) */}
      {[
        [45, 45],
        [155, 45],
        [44, 148],
        [156, 148],
      ].map(([sx, sy], i) => (
        <g key={`star-${i}`} transform={`translate(${sx}, ${sy})`} opacity="0.85">
          <path d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5 Z" fill="#B9E87C" />
        </g>
      ))}
      <circle cx="52" cy="116" r="1.8" fill="#B9E87C" opacity="0.75" />
      <circle cx="148" cy="116" r="1.8" fill="#B9E87C" opacity="0.75" />

      {/* Ground / Flared Rooted Trunk (Exact silhouette from reference Column 5) */}
      <motion.path
        d="M68 160 C82 158 92 146 94 124 L95 86 L105 86 L106 124 C108 146 118 158 132 160 C118 161 108 160 100 158 C92 160 82 161 68 160 Z"
        fill="#B9E87C"
        initial={animateDraw ? { opacity: 0, scaleY: 0.45 } : false}
        animate={{ opacity: 1, scaleY: 1 }}
        style={{ transformOrigin: '100px 160px' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Sweeping Lower & Middle Arching Boughs */}
      <motion.path
        d="M95 112 C80 112 63 108 49 95 C63 99 79 101 95 98 Z"
        fill="#B9E87C"
        initial={animateDraw ? { opacity: 0, scale: 0.7 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '95px 104px' }}
        transition={branchTransition(0.18)}
      />
      <motion.path
        d="M105 112 C120 112 137 108 151 95 C137 99 121 101 105 98 Z"
        fill="#B9E87C"
        initial={animateDraw ? { opacity: 0, scale: 0.7 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '105px 104px' }}
        transition={branchTransition(0.18)}
      />

      {/* Lower Secondary Drooping Twig Curves */}
      <motion.path
        d="M84 106 C73 114 66 122 61 129"
        stroke="#B9E87C"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.28)}
      />
      <motion.path
        d="M116 106 C127 114 134 122 139 129"
        stroke="#B9E87C"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.28)}
      />

      {/* Mid-Upper Symmetrical Forking Boughs */}
      <motion.path
        d="M96 95 C79 88 64 76 52 62 C66 70 81 80 96 84 Z"
        fill="#B9E87C"
        initial={animateDraw ? { opacity: 0, scale: 0.7 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '96px 88px' }}
        transition={branchTransition(0.35)}
      />
      <motion.path
        d="M104 95 C121 88 136 76 148 62 C134 70 119 80 104 84 Z"
        fill="#B9E87C"
        initial={animateDraw ? { opacity: 0, scale: 0.7 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '104px 88px' }}
        transition={branchTransition(0.35)}
      />

      {/* Central Crown Fork Boughs */}
      <motion.path
        d="M97 86 C93 72 86 60 76 50"
        stroke="#B9E87C"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.45)}
      />
      <motion.path
        d="M103 86 C107 72 114 60 124 50"
        stroke="#B9E87C"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.45)}
      />
      <motion.path
        d="M100 88 V52"
        stroke="#B9E87C"
        strokeWidth="4"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.5)}
      />

      {/* Almond-Shaped Botanical Leaf Clusters (Umbrella Canopy from Column 5) */}
      <motion.g
        initial={animateDraw ? { opacity: 0, scale: 0.75 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '100px 78px' }}
        transition={{ duration: 0.6, delay: animateDraw ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top Crown Arc */}
        <path d="M100 38 C103 44 103 50 100 55 C97 50 97 44 100 38 Z" fill="#B9E87C" />
        <path d="M88 41 C93 45 96 51 95 57 C90 53 87 47 88 41 Z" fill="#B9E87C" />
        <path d="M112 41 C113 47 110 53 105 57 C104 51 107 45 112 41 Z" fill="#B9E87C" />
        <path d="M72 44 C79 46 84 51 86 57 C79 55 74 50 72 44 Z" fill="#B9E87C" />
        <path d="M128 44 C126 50 121 55 114 57 C116 51 121 46 128 44 Z" fill="#B9E87C" />

        {/* Upper Lateral Canopy Leaves */}
        <path d="M56 52 C64 52 71 56 75 62 C67 62 60 58 56 52 Z" fill="#B9E87C" />
        <path d="M144 52 C140 58 133 62 125 62 C129 56 136 52 144 52 Z" fill="#B9E87C" />

        <path d="M44 66 C52 64 60 66 66 72 C58 74 50 72 44 66 Z" fill="#B9E87C" />
        <path d="M156 66 C150 72 142 74 134 72 C140 66 148 64 156 66 Z" fill="#B9E87C" />

        {/* Mid Canopy Foliage */}
        <path d="M40 82 C48 78 56 79 62 84 C55 88 47 87 40 82 Z" fill="#B9E87C" />
        <path d="M160 82 C153 87 145 88 138 84 C144 79 152 78 160 82 Z" fill="#B9E87C" />

        <path d="M43 97 C50 92 58 92 64 96 C58 101 50 101 43 97 Z" fill="#B9E87C" />
        <path d="M157 97 C150 101 142 101 136 96 C142 92 150 92 157 97 Z" fill="#B9E87C" />

        {/* Inner Canopy & Lower Branch Tip Leaves */}
        <ellipse cx="75" cy="70" rx="8" ry="3.8" transform="rotate(-28 75 70)" fill="#C6EE8D" />
        <ellipse cx="125" cy="70" rx="8" ry="3.8" transform="rotate(28 125 70)" fill="#C6EE8D" />
        <ellipse cx="83" cy="60" rx="7" ry="3.5" transform="rotate(-48 83 60)" fill="#C6EE8D" />
        <ellipse cx="117" cy="60" rx="7" ry="3.5" transform="rotate(48 117 60)" fill="#C6EE8D" />
        <ellipse cx="73" cy="87" rx="8" ry="3.8" transform="rotate(-14 73 87)" fill="#C6EE8D" />
        <ellipse cx="127" cy="87" rx="8" ry="3.8" transform="rotate(14 127 87)" fill="#C6EE8D" />

        {/* Lower Hanging Leaf Accents */}
        <path d="M56 134 C57 127 61 122 67 120 C66 127 62 132 56 134 Z" fill="#B9E87C" />
        <path d="M144 134 C138 132 134 127 133 120 C139 122 143 127 144 134 Z" fill="#B9E87C" />
      </motion.g>
    </svg>
  );
}
