import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface TopographicBackgroundProps {
  variant?: 'hero' | 'section';
  className?: string;
}

export function TopographicBackground({
  variant = 'hero',
  className = '',
}: TopographicBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle radial cobalt glow */}
      {variant === 'hero' ? (
        <>
          <div className="absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[#4263FF]/12 blur-[120px]" />
          <div className="absolute top-[30%] left-[-12%] h-[420px] w-[420px] rounded-full bg-[#00C2FF]/8 blur-[120px]" />
        </>
      ) : (
        <div className="absolute top-1/2 left-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4263FF]/6 blur-[130px]" />
      )}

      {/* Subtle topographic contour lines */}
      <motion.svg
        style={{ y: yOffset }}
        viewBox="0 0 1440 820"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-[112%] w-full opacity-[0.38]"
      >
        <g
          stroke={variant === 'hero' ? 'rgba(66,99,255,0.22)' : 'rgba(161,169,186,0.14)'}
          strokeWidth="1"
        >
          <path d="M-80 180 C 160 110, 340 280, 580 210 C 820 140, 1020 30, 1260 130 C 1380 180, 1460 160, 1540 120" />
          <path d="M-80 230 C 170 165, 360 325, 610 255 C 860 185, 1045 85, 1280 185 C 1400 235, 1470 215, 1540 180" />
          <path d="M-80 285 C 190 220, 390 370, 645 305 C 895 240, 1070 145, 1300 245 C 1410 295, 1480 280, 1540 240" />
          <path d="M-80 345 C 210 280, 420 420, 680 360 C 930 300, 1100 215, 1320 315 C 1420 360, 1490 350, 1540 310" />
          <path d="M-80 410 C 230 350, 450 480, 715 420 C 965 360, 1130 285, 1345 385 C 1440 425, 1500 415, 1540 385" />
          <path d="M-80 480 C 260 420, 480 545, 755 485 C 1005 425, 1165 360, 1375 460 C 1455 500, 1505 495, 1540 465" />
          <path d="M-80 555 C 290 495, 520 610, 795 555 C 1045 500, 1205 445, 1405 535 C 1475 565, 1515 565, 1540 540" />
        </g>

        <g
          stroke={variant === 'hero' ? 'rgba(0,194,255,0.16)' : 'rgba(66,99,255,0.12)'}
          strokeWidth="0.9"
        >
          <path d="M900 -40 C 940 90, 1080 140, 1190 95 C 1300 50, 1390 120, 1460 60" />
          <path d="M840 -40 C 890 135, 1065 195, 1215 145 C 1340 105, 1410 175, 1500 110" />
          <path d="M775 -40 C 840 185, 1050 250, 1240 200 C 1375 165, 1445 230, 1540 165" />
          <path d="M-40 620 C 160 560, 320 660, 470 760" />
          <path d="M-40 675 C 130 620, 275 710, 405 820" />
          <path d="M-40 730 C 100 680, 220 755, 325 840" />
        </g>

        {/* Subtle geometric contour rings */}
        <ellipse
          cx="1140"
          cy="340"
          rx="230"
          ry="135"
          transform="rotate(-14 1140 340)"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
        />
        <ellipse
          cx="1140"
          cy="340"
          rx="165"
          ry="92"
          transform="rotate(-14 1140 340)"
          stroke="rgba(0,194,255,0.09)"
          strokeWidth="1"
        />
        <ellipse
          cx="1140"
          cy="340"
          rx="98"
          ry="52"
          transform="rotate(-14 1140 340)"
          stroke="rgba(66,99,255,0.12)"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Vignette mask to fade edges smoothly while keeping shooting stars visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080B14]/55 via-transparent to-[#080B14]/55" />
    </div>
  );
}
