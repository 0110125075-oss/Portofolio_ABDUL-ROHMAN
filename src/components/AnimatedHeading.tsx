import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface ScrambleKickerProps {
  text: string;
  className?: string;
  immediate?: boolean;
}

export function ScrambleKicker({
  text,
  className = '',
  immediate = false,
}: ScrambleKickerProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const hasPlayed = useRef(false);

  const shouldStart = immediate || inView;

  useEffect(() => {
    if (!shouldStart || prefersReduced || hasPlayed.current) {
      if (prefersReduced) setDisplay(text);
      return;
    }

    hasPlayed.current = true;
    let frame = 0;
    const totalFrames = Math.max(18, text.length * 1.15);

    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, index) => {
          if (char === ' ' || char === '.' || char === ',' || char === '&') {
            return char;
          }
          if (index < revealedCount) {
            return char;
          }
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join('');

      setDisplay(next);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [shouldStart, prefersReduced, text]);

  return (
    <motion.p
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0, x: -12 }}
      animate={shouldStart ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`text-sm font-medium text-[#00C2FF] ${className}`}
    >
      <span className="inline-flex items-center gap-2.5">
        <motion.span
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0 }}
          animate={shouldStart ? { scaleX: 1 } : undefined}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block h-[1.5px] w-6 origin-left bg-gradient-to-r from-[#4263FF] to-[#00C2FF]"
        />
        <span>{display}</span>
      </span>
    </motion.p>
  );
}

interface KineticHeroNameProps {
  name: string;
  className?: string;
  as?: 'h1' | 'h2';
}

export function KineticHeroName({
  name,
  className = '',
  as = 'h1',
}: KineticHeroNameProps) {
  const prefersReduced = useReducedMotion();
  const words = name.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className} aria-label={name}>
        {name}
      </Tag>
    );
  }

  let charCounter = 0;

  return (
    <Tag
      className={`group/hero relative inline-block cursor-default ${className}`}
      aria-label={name}
      style={{ perspective: '900px' }}
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.26em]">
        {words.map((word, wordIdx) => (
          <span key={`${word}-${wordIdx}`} className="inline-flex overflow-hidden py-1 -my-1">
            {word.split('').map((char, charIdx) => {
              const currentIndex = charCounter++;
              return (
                <motion.span
                  key={`${char}-${wordIdx}-${charIdx}`}
                  initial={{
                    y: '115%',
                    opacity: 0,
                    rotateX: -72,
                    filter: 'blur(6px)',
                  }}
                  animate={{
                    y: '0%',
                    opacity: 1,
                    rotateX: 0,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    duration: 0.72,
                    delay: 0.14 + currentIndex * 0.042,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{
                    y: -7,
                    color: '#00C2FF',
                    transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="inline-block origin-bottom will-change-transform transition-[text-shadow] duration-200 hover:[text-shadow:0_0_24px_rgba(0,194,255,0.55)]"
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </span>

      {/* Subtle sliding accent sheen under the hero name */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className="mt-3 block h-[2px] w-full max-w-[340px] origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#4263FF] via-[#00C2FF] to-transparent"
      >
        <span className="heading-sheen-layer block h-full w-1/2" />
      </motion.span>
    </Tag>
  );
}

interface AnimatedSectionHeadingProps {
  id?: string;
  kicker: string;
  title: string;
  accentWord?: string;
  className?: string;
  showDivider?: boolean;
}

export function AnimatedSectionHeading({
  id,
  kicker,
  title,
  accentWord,
  className = '',
  showDivider = true,
}: AnimatedSectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const words = title.split(' ');

  return (
    <div ref={ref} className={className}>
      <ScrambleKicker text={kicker} />

      <h2
        id={id}
        style={{ perspective: '800px' }}
        className="font-display mt-3 text-balance text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.06] font-bold tracking-[-0.028em] text-[#F5F7FF]"
      >
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[.,!?]/g, '');
          const isAccent =
            accentWord &&
            cleanWord.toLowerCase() === accentWord.toLowerCase();

          return (
            <span
              key={`${word}-${idx}`}
              className="mr-[0.26em] inline-block overflow-hidden py-0.5 align-bottom last:mr-0"
            >
              <motion.span
                initial={
                  prefersReduced
                    ? false
                    : {
                        y: '112%',
                        opacity: 0,
                        rotate: idx % 2 === 0 ? 3 : -2,
                        rotateX: -35,
                      }
                }
                animate={
                  inView || prefersReduced
                    ? {
                        y: '0%',
                        opacity: 1,
                        rotate: 0,
                        rotateX: 0,
                      }
                    : undefined
                }
                transition={{
                  duration: 0.68,
                  delay: 0.08 + idx * 0.075,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  prefersReduced
                    ? undefined
                    : {
                        y: -3,
                        transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
                      }
                }
                className={`inline-block origin-bottom will-change-transform ${
                  isAccent
                    ? 'font-editorial animate-gradient-flow bg-gradient-to-r from-[#00C2FF] via-[#6C8BFF] to-[#FF334E] bg-clip-text pr-1 font-medium italic text-transparent'
                    : ''
                }`}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </h2>

      {showDivider && (
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0 }}
          animate={inView || prefersReduced ? { scaleX: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-5 h-[2px] w-24 origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#4263FF] via-[#00C2FF] to-transparent"
        >
          <span className="heading-sheen-layer block h-full w-1/2" />
        </motion.div>
      )}
    </div>
  );
}
