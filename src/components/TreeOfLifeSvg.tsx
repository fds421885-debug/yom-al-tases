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
        <rect x="2" y="2" width="60" height="60" rx="8" stroke="#C8A45D" strokeWidth="2" fill="#06402B" />
        <path
          d="M32 52C32 42 32 28 32 16M32 42C24 40 19 35 17 28M32 42C40 40 45 35 47 28M32 32C25 30 21 25 20 19M32 32C39 30 43 25 44 19M24 52H40"
          stroke="#C8A45D"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="17" cy="24" r="2.2" fill="#77AC90" />
        <circle cx="47" cy="24" r="2.2" fill="#77AC90" />
        <circle cx="32" cy="12" r="2.5" fill="#C8A45D" />
      </svg>
    );
  }

  const branchTransition = (delay: number) => ({
    duration: 0.9,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      role="img"
      aria-label="زخرفة فنية لشجرة الحياة مستوحاة من الفنون النجدية"
      className={className}
    >
      {/* Najdi Outer & Inner Frame */}
      <rect x="6" y="6" width="188" height="188" rx="12" stroke="#C8A45D" strokeWidth="2" fill="#06402B" />
      <rect
        x="16"
        y="16"
        width="168"
        height="168"
        rx="8"
        stroke="#77AC90"
        strokeWidth="1.2"
        strokeDasharray="6 4"
      />

      {/* Corner Sawtooth Triangles */}
      <polygon points="16,16 34,16 16,34" fill="#C8A45D" />
      <polygon points="184,16 166,16 184,34" fill="#C8A45D" />
      <polygon points="16,184 34,184 16,166" fill="#C8A45D" />
      <polygon points="184,184 166,184 184,166" fill="#C8A45D" />

      {/* Rooted Trunk */}
      <motion.path
        d="M72 164C88 164 95 148 96 128V52H104V128C105 148 112 164 128 164H72Z"
        fill="#77AC90"
        initial={animateDraw ? { opacity: 0, scaleY: 0.4 } : false}
        animate={{ opacity: 1, scaleY: 1 }}
        style={{ transformOrigin: '100px 164px' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Symmetrical Branches */}
      <motion.path
        d="M96 132C76 132 62 120 56 104"
        stroke="#77AC90"
        strokeWidth="6"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.25)}
      />
      <motion.path
        d="M104 132C124 132 138 120 144 104"
        stroke="#77AC90"
        strokeWidth="6"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.25)}
      />
      <motion.path
        d="M96 104C78 102 64 90 58 72"
        stroke="#77AC90"
        strokeWidth="5.5"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.45)}
      />
      <motion.path
        d="M104 104C122 102 136 90 142 72"
        stroke="#77AC90"
        strokeWidth="5.5"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.45)}
      />
      <motion.path
        d="M96 76C84 72 76 62 74 48"
        stroke="#77AC90"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.65)}
      />
      <motion.path
        d="M104 76C116 72 124 62 126 48"
        stroke="#77AC90"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={branchTransition(0.65)}
      />

      {/* Stylized Najdi Leaves & Golden Fruits */}
      <motion.g
        initial={animateDraw ? { opacity: 0, scale: 0.7 } : false}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: '100px 80px' }}
        transition={{ duration: 0.7, delay: animateDraw ? 0.85 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <ellipse cx="48" cy="96" rx="10" ry="5" transform="rotate(-30 48 96)" fill="#C8A45D" />
        <ellipse cx="152" cy="96" rx="10" ry="5" transform="rotate(30 152 96)" fill="#C8A45D" />
        <ellipse cx="52" cy="64" rx="10" ry="5" transform="rotate(-25 52 64)" fill="#C8A45D" />
        <ellipse cx="148" cy="64" rx="10" ry="5" transform="rotate(25 148 64)" fill="#C8A45D" />
        <ellipse cx="70" cy="42" rx="9" ry="4.5" transform="rotate(-45 70 42)" fill="#77AC90" />
        <ellipse cx="130" cy="42" rx="9" ry="4.5" transform="rotate(45 130 42)" fill="#77AC90" />
        <ellipse cx="100" cy="36" rx="6" ry="11" fill="#C8A45D" />
        <circle cx="68" cy="112" r="3.5" fill="#C8A45D" />
        <circle cx="132" cy="112" r="3.5" fill="#C8A45D" />
        <circle cx="76" cy="84" r="3.5" fill="#C8A45D" />
        <circle cx="124" cy="84" r="3.5" fill="#C8A45D" />
      </motion.g>
    </svg>
  );
}
