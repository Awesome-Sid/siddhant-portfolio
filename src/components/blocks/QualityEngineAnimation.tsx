"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/animations";

export default function QualityEngineAnimation() {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 440 250"
      className="w-full max-w-lg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ========== GEAR CLUSTER (left-center) ========== */}

      {/* Large gear — core */}
      <motion.g
        animate={reduced ? {} : { rotate: 360 }}
        transition={reduced ? {} : { duration: 14, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "130px 110px" }}
      >
        <circle cx="130" cy="110" r="36" fill="none" stroke="oklch(0.28 0.005 30)" strokeWidth="2" />
        <circle cx="130" cy="110" r="10" fill="oklch(0.25 0.005 30)" stroke="#F46C38" strokeWidth="2.5" />
        {[0, 51, 102, 154, 205, 257, 308].map((angle) => (
          <rect
            key={angle}
            x="127"
            y="66"
            width="6"
            height="17"
            rx="3"
            fill="#F46C38"
            fillOpacity="0.8"
            transform={`rotate(${angle} 130 110)`}
          />
        ))}
      </motion.g>

      {/* Medium gear — top-left, meshed */}
      <motion.g
        animate={reduced ? {} : { rotate: -360 }}
        transition={reduced ? {} : { duration: 9, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "92px 72px" }}
      >
        <circle cx="92" cy="72" r="22" fill="none" stroke="oklch(0.26 0.005 30)" strokeWidth="1.5" />
        <circle cx="92" cy="72" r="6" fill="oklch(0.25 0.005 30)" stroke="#C5FF41" strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <rect
            key={angle}
            x="90"
            y="43"
            width="5"
            height="12"
            rx="2.5"
            fill="#C5FF41"
            fillOpacity="0.75"
            transform={`rotate(${angle} 92 72)`}
          />
        ))}
      </motion.g>

      {/* Small gear — bottom, meshed */}
      <motion.g
        animate={reduced ? {} : { rotate: 360 }}
        transition={reduced ? {} : { duration: 6, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "135px 155px" }}
      >
        <circle cx="135" cy="155" r="16" fill="none" stroke="oklch(0.26 0.005 30)" strokeWidth="1.5" />
        <circle cx="135" cy="155" r="4.5" fill="oklch(0.25 0.005 30)" stroke="#F46C38" strokeWidth="1.5" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <rect
            key={angle}
            x="133"
            y="135"
            width="5"
            height="10"
            rx="2"
            fill="#F46C38"
            fillOpacity="0.7"
            transform={`rotate(${angle} 135 155)`}
          />
        ))}
      </motion.g>

      {/* ========== SCAN PULSE RINGS ========== */}

      {[0, 1, 2].map((i) => (
        <motion.circle
          key={`scan-${i}`}
          cx="130" cy="110" r="30"
          stroke="#F46C38" strokeWidth="1.2" fill="none"
          animate={reduced ? {} : { r: [30, 62, 90], opacity: [0.55, 0.15, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: i * 0.9 }}
        />
      ))}
      {[0, 1].map((i) => (
        <motion.circle
          key={`scan-lime-${i}`}
          cx="130" cy="110" r="30"
          stroke="#C5FF41" strokeWidth="0.8" fill="none"
          animate={reduced ? {} : { r: [30, 55, 78], opacity: [0.5, 0.12, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 0.5 + i * 0.9 }}
        />
      ))}

      {/* ========== CONVEYOR + FLOW (bottom) — front view ========== */}

      {/* Left roller */}
      <motion.g
        animate={reduced ? {} : { rotate: 360 }}
        transition={reduced ? {} : { duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "60px 195px" }}
      >
        <circle cx="60" cy="195" r="16" fill="oklch(0.2 0.005 30)" stroke="oklch(0.32 0.005 30)" strokeWidth="1.5" />
        <circle cx="60" cy="195" r="4" fill="oklch(0.28 0.005 30)" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <line key={`L-${angle}`} x1="60" y1="195" x2="60" y2="180"
            stroke="oklch(0.28 0.005 30)" strokeWidth="1.2"
            transform={`rotate(${angle} 60 195)`} />
        ))}
      </motion.g>

      {/* Right roller */}
      <motion.g
        animate={reduced ? {} : { rotate: 360 }}
        transition={reduced ? {} : { duration: 2, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "380px 195px" }}
      >
        <circle cx="380" cy="195" r="16" fill="oklch(0.2 0.005 30)" stroke="oklch(0.32 0.005 30)" strokeWidth="1.5" />
        <circle cx="380" cy="195" r="4" fill="oklch(0.28 0.005 30)" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <line key={`R-${angle}`} x1="380" y1="195" x2="380" y2="180"
            stroke="oklch(0.28 0.005 30)" strokeWidth="1.2"
            transform={`rotate(${angle} 380 195)`} />
        ))}
      </motion.g>

      {/* Belt surface (top of rollers) */}
      <rect x="44" y="178" width="352" height="4" rx="2" fill="oklch(0.24 0.005 30)" />

      {/* Belt returning path (bottom of rollers) */}
      <rect x="44" y="208" width="352" height="2" rx="1" fill="oklch(0.18 0.005 30)" />

      {/* Roller stands/legs */}
      <rect x="57" y="210" width="6" height="10" rx="1.5" fill="oklch(0.22 0.005 30)" />
      <rect x="377" y="210" width="6" height="10" rx="1.5" fill="oklch(0.22 0.005 30)" />

      {/* Flowing test units on belt */}
      {[0, 1, 2, 3].map((i) => (
        <motion.g
          key={`unit-${i}`}
          animate={reduced ? {} : { x: [i * 80, 352, 352, i * 80] }}
          transition={reduced ? {} : { duration: 8, repeat: Infinity, ease: "linear", delay: i * 2 }}
        >
          <rect x="50" y="162" width="16" height="14" rx="3.5" fill="oklch(0.22 0.005 30)" stroke="#F46C38" strokeWidth="1.5" />
          <circle cx="58" cy="168" r="3" fill="#F46C38" />
        </motion.g>
      ))}

      {/* ========== SCANNER GATE + VERIFICATION (right side) ========== */}

      {/* Gate pillars */}
      <rect x="280" y="145" width="5" height="70" rx="2.5" fill="oklch(0.22 0.005 30)" stroke="oklch(0.35 0.005 30)" strokeWidth="1" />
      <rect x="320" y="145" width="5" height="70" rx="2.5" fill="oklch(0.22 0.005 30)" stroke="oklch(0.35 0.005 30)" strokeWidth="1" />

      {/* Indicator light on top */}
      <motion.circle
        cx="302" cy="140" r="3.5" fill="#F46C38"
        animate={reduced ? {} : { opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Horizontal scan beam across gate */}
      <motion.line
        x1="285" y1="168" x2="318" y2="168"
        stroke="#F46C38" strokeWidth="2" strokeLinecap="round"
        animate={reduced ? {} : { opacity: [0.15, 0.9, 0.15], y1: [168, 200, 168], y2: [168, 200, 168] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.line
        x1="285" y1="168" x2="318" y2="168"
        stroke="#C5FF41" strokeWidth="1" strokeLinecap="round"
        animate={reduced ? {} : { opacity: [0, 0.7, 0], y1: [168, 195, 168], y2: [168, 195, 168] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />

      {/* Vertical light beams (pillar glow edges) */}
      <motion.rect
        x="282" y="148" width="3" height="64" rx="1.5"
        fill="#F46C38" fillOpacity="0.15"
        animate={reduced ? {} : { opacity: [0, 0.15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.rect
        x="320" y="148" width="3" height="64" rx="1.5"
        fill="#F46C38" fillOpacity="0.15"
        animate={reduced ? {} : { opacity: [0, 0.15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      {/* Checkmark stamp — periodic */}
      <motion.g
        animate={reduced ? {} : { opacity: [0, 0, 1, 1, 0, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.g
          animate={reduced ? {} : { scale: [0, 1.3, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 7.5, ease: "easeOut" }}
          style={{ transformOrigin: "300px 170px" }}
        >
          <circle cx="300" cy="170" r="13" fill="#C5FF41" />
          <path d="M 293 170 L 297 175 L 308 164" stroke="oklch(0 0 0)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </motion.g>
      </motion.g>

      {/* ========== PARTICLES + AMBIENT (around gears) ========== */}

      <defs>
        <radialGradient id="gateGlow">
          <stop offset="0%" stopColor="#F46C38" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F46C38" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Gear-contact sparkles */}
      {[
        { cx: 115, cy: 78, delay: 0 },
        { cx: 142, cy: 85, delay: 0.6 },
        { cx: 120, cy: 148, delay: 1.2 },
        { cx: 160, cy: 130, delay: 1.8 },
        { cx: 100, cy: 120, delay: 2.4 },
        { cx: 148, cy: 105, delay: 3.0 },
      ].map((dot, i) => (
        <motion.circle
          key={`dot-${i}`}
          cx={dot.cx} cy={dot.cy} r={1.8}
          fill={i % 2 === 0 ? "#F46C38" : "#C5FF41"}
          animate={reduced ? {} : {
            opacity: [0, 1, 0],
            r: [1, 3.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: dot.delay,
            repeatDelay: 3,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Core pulse glow */}
      <motion.circle
        cx="130" cy="110" r="8"
        fill="url(#gateGlow)"
        animate={reduced ? {} : { r: [8, 14, 8], opacity: [0.6, 0.2, 0.6] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ========== LABEL ========== */}
      <text x="220" y="238" textAnchor="middle" fill="oklch(0.55 0.01 30)" fontSize="10" fontFamily="Satoshi, sans-serif" fontWeight="700" letterSpacing="1">
        QUALITY ENGINE — SCAN, VERIFY, SHIP
      </text>
    </motion.svg>
  );
}
