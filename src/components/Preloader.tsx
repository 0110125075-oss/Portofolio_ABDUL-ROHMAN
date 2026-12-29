import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 120 + (i % 3) * 44;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    color: i % 3 === 0 ? '#00C2FF' : i % 3 === 1 ? '#4263FF' : '#FF334E',
    size: i % 2 === 0 ? 7 : 5,
  };
});

export function Preloader() {
  const { profile } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<'in' | 'burst' | 'exit'>('in');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(progressTimer);
          return 100;
        }
        return Math.min(100, prev + 8);
      });
    }, 85);

    const burstTimer = window.setTimeout(() => {
      setPhase('burst');
    }, 1150);

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, 1680);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2200);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(burstTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    setPhase('exit');
    setTimeout(() => setVisible(false), 260);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#080B14]"
        >
          {/* Ambient radial glow */}
          <motion.div
            aria-hidden="true"
            animate={
              phase === 'burst' || phase === 'exit'
                ? { scale: 2.3, opacity: 0.85 }
                : { scale: [0.9, 1.15, 1], opacity: 0.65 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#4263FF]/32 via-[#00C2FF]/24 to-[#FF334E]/18 blur-[110px]"
          />

          {/* Orbiting cosmic neon rings */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.6, opacity: 0, rotate: 0 }}
            animate={
              phase === 'exit'
                ? { scale: 3.4, opacity: 0, rotate: 140 }
                : { scale: 1, opacity: 1, rotate: 360 }
            }
            transition={{
              rotate: { duration: 6, repeat: Infinity, ease: 'linear' },
              scale: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.45 },
            }}
            className="pointer-events-none absolute h-56 w-56 rounded-full border border-dashed border-[#00C2FF]/45 sm:h-64 sm:w-64"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
            animate={
              phase === 'exit'
                ? { scale: 3.9, opacity: 0, rotate: -180 }
                : { scale: 1, opacity: 1, rotate: -360 }
            }
            transition={{
              rotate: { duration: 4.5, repeat: Infinity, ease: 'linear' },
              scale: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.5 },
            }}
            className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#4263FF]/50 border-t-[#FF334E]/80 sm:h-52 sm:w-52"
          />

          {/* Radial sparkle burst particles */}
          <div aria-hidden="true" className="pointer-events-none absolute">
            {BURST_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={
                  phase === 'burst' || phase === 'exit'
                    ? { x: p.x, y: p.y, scale: [0, 1.4, 0], opacity: [0, 1, 0] }
                    : { x: 0, y: 0, scale: 0, opacity: 0 }
                }
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  backgroundColor: p.color,
                  width: p.size,
                  height: p.size,
                  boxShadow: `0 0 12px ${p.color}`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              />
            ))}
          </div>

          {/* Central AR monogram with kinetic bounce & portal zoom exit */}
          <motion.div
            initial={{ scale: 0.55, opacity: 0, rotate: -12 }}
            animate={
              phase === 'exit'
                ? { scale: 6.5, opacity: 0, rotate: 0 }
                : phase === 'burst'
                ? { scale: [1, 1.14, 1], opacity: 1, rotate: 0 }
                : { scale: 1, opacity: 1, rotate: 0 }
            }
            transition={
              phase === 'exit'
                ? { duration: 0.52, ease: [0.7, 0, 0.25, 1] }
                : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
            }
            className="relative z-10 flex flex-col items-center justify-center select-none will-change-transform"
          >
            <span className="font-display animate-gradient-flow bg-gradient-to-br from-[#F5F7FF] via-[#00C2FF] to-[#FF334E] bg-clip-text text-[clamp(4.4rem,13vw,8.2rem)] leading-none font-bold tracking-[-0.06em] text-transparent">
              {profile.initials}
            </span>
          </motion.div>

          {/* Energetic tagline & sleek progress bar */}
          <motion.div
            animate={
              phase === 'exit'
                ? { opacity: 0, y: 20 }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.35 }}
            className="relative z-10 mt-10 flex flex-col items-center gap-3 px-6 text-center"
          >
            <p className="font-editorial text-sm italic text-[#DCE4FF]/90 sm:text-base">
              Entering {profile.name}&apos;s Universe
            </p>
            <div className="h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#4263FF] via-[#00C2FF] to-[#FF334E] transition-[width] duration-100"
              />
            </div>
            <span className="font-mono text-[11px] tabular-nums text-[#A1A9BA]">
              {progress}%
            </span>
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 bottom-6 z-20 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/50 hover:text-[#F5F7FF]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
