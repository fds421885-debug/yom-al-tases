import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_STAGE_IMAGE } from '../data/heritageData';
import { useMotionConfig } from '../hooks/useMotionConfig';
import { NajdiShurfatBorder, SaduWeaveBand } from './NajdiPatterns';

export function HeritageStageBackground() {
  const [imgFailed, setImgFailed] = useState(false);
  const { shouldAnimateAmbient, prefersReducedMotion } = useMotionConfig();
  const { scrollY } = useScroll();

  const curtainParallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 48]);
  const palmParallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 28]);
  const saduParallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 64]);
  const lightParallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : -30]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${
        shouldAnimateAmbient ? '' : 'motion-paused'
      }`}
      aria-hidden="true"
    >
      {/* Layer 1: Deep Emerald Heritage Stage, Curtains & Najdi Arches */}
      <motion.div style={{ y: curtainParallaxY }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[#002819]" />

        {!imgFailed && (
          <img
            src={HERO_STAGE_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-28 mix-blend-luminosity"
          />
        )}

        {/* Emerald Theater Curtains (Right & Left Drapes with Golden Trim) */}
        <div
          className="absolute inset-y-0 right-0 w-24 sm:w-44 lg:w-64 opacity-85"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(6,64,43,0.95) 0px, rgba(0,40,25,0.98) 18px, rgba(14,107,71,0.55) 34px, rgba(0,40,25,0.98) 48px)',
            maskImage: 'linear-gradient(to left, black 45%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 45%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-0 w-24 sm:w-44 lg:w-64 opacity-85"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(0,40,25,0.98) 0px, rgba(14,107,71,0.55) 16px, rgba(0,40,25,0.98) 32px, rgba(6,64,43,0.95) 48px)',
            maskImage: 'linear-gradient(to right, black 45%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 45%, transparent 100%)',
          }}
        />

        {/* Architectural Najdi Arches & Mud-brick Silhouette */}
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-44 sm:h-60 opacity-20"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 240V140H120V110C120 75 148 52 180 52C212 52 240 75 240 110V140H380V95C380 62 406 40 436 40C466 40 492 62 492 95V140H948V95C948 62 974 40 1004 40C1034 40 1060 62 1060 95V140H1200V110C1200 75 1228 52 1260 52C1292 52 1320 75 1320 110V140H1440V240H0Z"
            fill="#06402B"
            stroke="#C8A45D"
            strokeWidth="1.5"
          />
          <line x1="0" y1="186" x2="1440" y2="186" stroke="#C8A45D" strokeOpacity="0.4" strokeDasharray="8 6" />
        </svg>

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#002819]/85 via-[#06402B]/55 to-[#002819]/92" />
      </motion.div>

      {/* Layer 2: Swaying Palm Fronds in the Upper Breeze */}
      <motion.div style={{ y: palmParallaxY }} className="absolute inset-0">
        {/* Top-Right Palm Canopy */}
        <svg
          className="animate-palm-sway absolute -top-6 -right-8 w-56 sm:w-80 lg:w-[420px] h-auto opacity-30 sm:opacity-35"
          viewBox="0 0 360 220"
          fill="none"
        >
          <path d="M350 10C280 28 210 62 150 118" stroke="#77AC90" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M350 14C295 45 245 88 195 148" stroke="#C8A45D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M342 6C260 12 185 30 112 72" stroke="#77AC90" strokeWidth="3" strokeLinecap="round" />
          {[
            'M305 26C285 45 274 62 268 82',
            'M275 38C252 58 240 78 232 100',
            'M245 54C222 76 208 96 200 120',
            'M215 74C194 94 182 114 176 138',
            'M186 96C168 114 156 132 152 152',
            'M290 18C262 18 240 24 218 36',
            'M250 24C224 26 202 34 182 48',
            'M212 34C186 38 164 48 146 64',
          ].map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={idx % 2 === 0 ? '#77AC90' : '#C8A45D'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Top-Left Palm Canopy */}
        <svg
          className="animate-palm-sway-reverse absolute -top-6 -left-8 w-56 sm:w-80 lg:w-[420px] h-auto opacity-30 sm:opacity-35"
          viewBox="0 0 360 220"
          fill="none"
        >
          <path d="M10 10C80 28 150 62 210 118" stroke="#77AC90" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M10 14C65 45 115 88 165 148" stroke="#C8A45D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 6C100 12 175 30 248 72" stroke="#77AC90" strokeWidth="3" strokeLinecap="round" />
          {[
            'M55 26C75 45 86 62 92 82',
            'M85 38C108 58 120 78 128 100',
            'M115 54C138 76 152 96 160 120',
            'M145 74C166 94 178 114 184 138',
            'M174 96C192 114 204 132 208 152',
            'M70 18C98 18 120 24 142 36',
            'M110 24C136 26 158 34 178 48',
            'M148 34C174 38 196 48 214 64',
          ].map((d, idx) => (
            <path
              key={idx}
              d={d}
              stroke={idx % 2 === 0 ? '#77AC90' : '#C8A45D'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      </motion.div>

      {/* Layer 3: Subtle Monumental Tree Aura behind Stage Center */}
      <div className="absolute inset-0 flex items-center justify-center opacity-12">
        <svg width="620" height="620" viewBox="0 0 200 200" fill="none" className="translate-y-8">
          <circle cx="100" cy="100" r="88" stroke="#C8A45D" strokeWidth="0.6" strokeDasharray="3 5" />
          <circle cx="100" cy="100" r="68" stroke="#77AC90" strokeWidth="0.6" />
          <path
            d="M78 160C90 160 96 146 97 128V56H103V128C104 146 110 160 122 160H78Z"
            fill="#C8A45D"
            fillOpacity="0.35"
          />
          <path d="M97 128C78 126 62 114 54 96" stroke="#C8A45D" strokeWidth="3" strokeLinecap="round" />
          <path d="M103 128C122 126 138 114 146 96" stroke="#C8A45D" strokeWidth="3" strokeLinecap="round" />
          <path d="M97 96C80 92 66 80 60 64" stroke="#77AC90" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M103 96C120 92 134 80 140 64" stroke="#77AC90" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Layer 4: Slow-Drifting Sadu Weaving & Najdi Shurfat Borders */}
      <motion.div style={{ y: saduParallaxY }} className="absolute inset-0">
        <div className="absolute top-0 inset-x-0 opacity-70">
          <NajdiShurfatBorder />
        </div>
        <div className="hidden sm:block absolute bottom-8 -inset-x-10 opacity-45 animate-sadu-drift">
          <SaduWeaveBand />
        </div>
        <div className="sm:hidden absolute bottom-4 -inset-x-8 opacity-40">
          <SaduWeaveBand />
        </div>
      </motion.div>

      {/* Layer 5: Cinematic Ambient Warm Golden Heritage Lighting */}
      <motion.div style={{ y: lightParallaxY }} className="absolute inset-0">
        {/* Top Stage Lantern Radiance */}
        <div
          className="animate-ambient-pulse absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] sm:w-[780px] h-[360px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(200,164,93,0.22) 0%, rgba(119,172,144,0.10) 45%, transparent 72%)',
          }}
        />
        {/* Side Warm Candlelight Glow */}
        <div
          className="animate-ambient-pulse absolute bottom-0 right-[8%] w-72 h-72 rounded-full blur-3xl"
          style={{
            animationDelay: '2.5s',
            background: 'radial-gradient(circle, rgba(200,164,93,0.16) 0%, transparent 70%)',
          }}
        />
        <div
          className="animate-ambient-pulse absolute bottom-10 left-[12%] w-64 h-64 rounded-full blur-3xl"
          style={{
            animationDelay: '4s',
            background: 'radial-gradient(circle, rgba(14,107,71,0.28) 0%, transparent 70%)',
          }}
        />
      </motion.div>
    </div>
  );
}
