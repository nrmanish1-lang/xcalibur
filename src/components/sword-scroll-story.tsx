"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function SwordScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 28,
    mass: 0.35,
  });

  const swordY = useTransform(
    progress,
    [0, 1],
    shouldReduceMotion ? ["8%", "8%"] : ["34%", "-42%"]
  );
  const swordRotate = useTransform(
    progress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [-2.2, 0.4, 1.8]
  );
  const swordOpacity = useTransform(progress, [0, 0.08, 0.9, 1], [0.26, 0.7, 0.62, 0.24]);
  const lightY = useTransform(
    progress,
    [0, 1],
    shouldReduceMotion ? ["42%", "42%"] : ["64%", "16%"]
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div className="sticky top-0 hidden h-screen overflow-hidden lg:block">
        <motion.div
          className="absolute left-1/2 top-1/2 h-[132vh] w-[min(26vw,24rem)] -translate-x-1/2 -translate-y-1/2"
          style={{ y: swordY, rotate: swordRotate, opacity: swordOpacity }}
        >
          <SwordSvg />
        </motion.div>

        <motion.div
          className="absolute left-1/2 h-56 w-[42rem] -translate-x-1/2 rounded-full bg-stone-200/[0.055] blur-3xl"
          style={{ top: lightY }}
        />
        <motion.div
          className="absolute left-[54%] top-1/2 h-[80vh] w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-stone-100/20 to-transparent"
          style={{ opacity: swordOpacity }}
        />
      </div>
      <div className="sticky top-0 h-screen overflow-hidden opacity-40 lg:hidden">
        <div className="absolute left-1/2 top-1/2 h-[112vh] w-24 -translate-x-1/2 -translate-y-1/2 rotate-[-4deg]">
          <SwordSvg />
        </div>
        <div className="absolute left-1/2 top-1/2 h-[70vh] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-stone-100/18 to-transparent" />
      </div>
    </div>
  );
}

function SwordSvg() {
  return (
    <svg
      viewBox="0 0 420 2200"
      className="h-full w-full overflow-visible drop-shadow-[0_70px_120px_rgba(0,0,0,0.55)]"
      fill="none"
      role="img"
    >
      <defs>
        <linearGradient id="bladeCore" x1="210" x2="210" y1="116" y2="1540">
          <stop offset="0" stopColor="#f5f1e8" stopOpacity="0.82" />
          <stop offset="0.18" stopColor="#aaa59b" stopOpacity="0.74" />
          <stop offset="0.48" stopColor="#ebe4d5" stopOpacity="0.55" />
          <stop offset="0.74" stopColor="#77736d" stopOpacity="0.68" />
          <stop offset="1" stopColor="#d9d0be" stopOpacity="0.76" />
        </linearGradient>
        <linearGradient id="bladeLeft" x1="126" x2="210" y1="148" y2="1540">
          <stop stopColor="#2f3136" stopOpacity="0.86" />
          <stop offset="0.42" stopColor="#b9b3a9" stopOpacity="0.38" />
          <stop offset="1" stopColor="#16171a" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="bladeRight" x1="294" x2="210" y1="148" y2="1540">
          <stop stopColor="#f0eadf" stopOpacity="0.56" />
          <stop offset="0.46" stopColor="#55565a" stopOpacity="0.48" />
          <stop offset="1" stopColor="#ddd3bf" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="edgeGlow" x1="0" x2="420" y1="0" y2="0">
          <stop stopColor="#fff7e8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff7e8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff7e8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="hiltMetal" cx="50%" cy="50%" r="62%">
          <stop offset="0" stopColor="#e4dac7" stopOpacity="0.8" />
          <stop offset="0.42" stopColor="#796f60" stopOpacity="0.92" />
          <stop offset="1" stopColor="#171311" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="grip" x1="160" x2="260" y1="1650" y2="2070">
          <stop stopColor="#100f11" />
          <stop offset="0.5" stopColor="#3b342e" />
          <stop offset="1" stopColor="#08080a" />
        </linearGradient>
        <filter id="softMetalShadow" x="-80%" y="-20%" width="260%" height="150%">
          <feDropShadow dx="0" dy="34" stdDeviation="30" floodColor="#000000" floodOpacity="0.65" />
          <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#eadbc0" floodOpacity="0.12" />
        </filter>
      </defs>

      <g filter="url(#softMetalShadow)">
        <path
          d="M210 60C236 134 281 626 285 1315L210 1608L135 1315C139 626 184 134 210 60Z"
          fill="url(#bladeCore)"
          opacity="0.9"
        />
        <path
          d="M210 60C178 280 148 747 135 1315L210 1608V60Z"
          fill="url(#bladeLeft)"
        />
        <path
          d="M210 60C242 280 272 747 285 1315L210 1608V60Z"
          fill="url(#bladeRight)"
        />
        <path
          d="M210 90V1588"
          stroke="#fff8ea"
          strokeOpacity="0.22"
          strokeWidth="3"
        />
        <path
          d="M136 1300C150 1328 176 1362 210 1608C244 1362 270 1328 284 1300"
          stroke="#f2e7d4"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <path
          d="M151 404C139 686 134 1012 135 1316"
          stroke="#050506"
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <path
          d="M269 404C281 686 286 1012 285 1316"
          stroke="#fff7e8"
          strokeOpacity="0.24"
          strokeWidth="2"
        />

        <ellipse cx="210" cy="1586" rx="114" ry="26" fill="url(#hiltMetal)" />
        <path
          d="M58 1554C102 1534 154 1534 210 1568C266 1534 318 1534 362 1554C326 1592 270 1612 210 1596C150 1612 94 1592 58 1554Z"
          fill="url(#hiltMetal)"
        />
        <path
          d="M70 1554C116 1568 160 1568 210 1556C260 1568 304 1568 350 1554"
          stroke="#f8ecd8"
          strokeOpacity="0.22"
          strokeWidth="3"
        />
        <rect x="176" y="1566" width="68" height="82" rx="24" fill="url(#hiltMetal)" />
        <rect x="166" y="1634" width="88" height="394" rx="40" fill="url(#grip)" />
        <path
          d="M172 1700C206 1668 216 1668 250 1700M172 1780C206 1748 216 1748 250 1780M172 1860C206 1828 216 1828 250 1860M172 1940C206 1908 216 1908 250 1940"
          stroke="#c4b49a"
          strokeOpacity="0.24"
          strokeWidth="6"
        />
        <ellipse cx="210" cy="2064" rx="68" ry="74" fill="url(#hiltMetal)" />
        <ellipse cx="210" cy="2060" rx="32" ry="34" fill="#0a0909" opacity="0.8" />
      </g>

      <path
        d="M86 820C146 790 274 790 334 820"
        stroke="url(#edgeGlow)"
        strokeWidth="2"
        opacity="0.55"
      />
      <path
        d="M72 1548C130 1526 176 1540 210 1564C244 1540 290 1526 348 1548"
        stroke="url(#edgeGlow)"
        strokeWidth="3"
        opacity="0.5"
      />
    </svg>
  );
}
