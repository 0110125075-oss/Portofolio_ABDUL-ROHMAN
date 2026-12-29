import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SafeImage } from './SafeImage';

const TITLE_LINES = ['WELCOME TO MY', 'PORTFOLIO'];

export function CoverSection() {
  const { profile } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only parallax matching the video cover transition
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const scrollToIntro = () => {
    const el = document.getElementById('intro');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Cover"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-[#080B14]"
    >
      {/* Full-bleed background photograph with scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <SafeImage
          src={profile.coverImage}
          alt={`Foto cover personal ${profile.name}`}
          loading="eager"
          fallbackLabel={profile.name}
          className="h-full w-full object-cover object-[58%_28%]"
        />
      </motion.div>

      {/* Atmospheric color grading & measured dark scrims so text stays ultra-legible
          and blends seamlessly into the #080B14 hero below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#080B14]/38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(66,99,255,0.12)_0%,rgba(8,11,20,0.45)_62%,rgba(8,11,20,0.85)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080B14]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#080B14] via-[#080B14]/65 to-transparent"
      />

      {/* Centered kinetic cover headline inspired by the reference video */}
      <motion.div
        style={prefersReduced ? undefined : { y: titleY, opacity: titleOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-16 text-center sm:pb-20 lg:px-8"
      >
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 text-xs font-medium tracking-[0.26em] text-[#00C2FF] uppercase sm:text-sm"
        >
          {profile.name}
        </motion.p>

        <h1
          aria-label="Welcome to my portfolio"
          className="font-display flex flex-col items-center text-[clamp(2.4rem,8.4vw,7rem)] leading-[0.94] font-bold tracking-[-0.03em] text-[#F5F7FF] drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
        >
          {TITLE_LINES.map((line, lineIdx) => (
            <span
              key={line}
              className="inline-block overflow-hidden px-2 py-1"
            >
              <motion.span
                initial={
                  prefersReduced
                    ? false
                    : { y: '112%', opacity: 0, rotateX: -40 }
                }
                animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 0.82,
                  delay: 0.25 + lineIdx * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block origin-bottom ${
                  lineIdx === 1
                    ? 'animate-gradient-flow bg-gradient-to-r from-[#F5F7FF] via-[#DCE4FF] to-[#00C2FF] bg-clip-text text-transparent'
                    : ''
                }`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-xs text-[#DCE4FF]/85 sm:text-sm"
        >
          <span>{profile.roleLine}</span>
          <span aria-hidden="true" className="mx-2.5 text-white/35">
            ·
          </span>
          <span>{profile.location}</span>
        </motion.p>

        {/* Scroll trigger */}
        <motion.button
          type="button"
          onClick={scrollToIntro}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Scroll down to introduction"
          className="group mt-10 inline-flex flex-col items-center gap-2 text-xs text-[#DCE4FF]/80 transition-colors hover:text-[#F5F7FF]"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080B14]/45 backdrop-blur-md transition-colors group-hover:border-[#00C2FF]/65 group-hover:text-[#00C2FF]"
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}
