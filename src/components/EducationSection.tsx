import { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EducationItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';

/**
 * Main jagged tectonic fissure path (normalized viewBox 0 0 120 1000).
 * Branches shoot outward around the four education epicenters.
 */
const MAIN_CRACK_PATH =
  'M 60 0 L 54 45 L 67 88 L 52 135 L 63 175 L 49 218 L 65 268 L 53 318 L 69 362 L 50 408 L 62 456 L 46 502 L 68 548 L 55 596 L 72 642 L 49 690 L 63 738 L 51 785 L 67 836 L 54 888 L 64 942 L 60 1000';

const BRANCH_FRACTURES = [
  // Epicenter 1 branches (~12% height)
  { d: 'M 52 135 L 28 118 L 12 126', threshold: 0.14 },
  { d: 'M 67 88 L 94 74 L 110 82', threshold: 0.12 },
  { d: 'M 63 175 L 88 188 L 106 181', threshold: 0.18 },
  // Epicenter 2 branches (~38% height)
  { d: 'M 53 318 L 26 304 L 8 314', threshold: 0.36 },
  { d: 'M 69 362 L 96 346 L 112 356', threshold: 0.4 },
  { d: 'M 50 408 L 30 426 L 16 420', threshold: 0.44 },
  // Epicenter 3 branches (~64% height)
  { d: 'M 46 502 L 24 516 L 10 510', threshold: 0.56 },
  { d: 'M 68 548 L 95 534 L 110 546', threshold: 0.62 },
  { d: 'M 72 642 L 98 660 L 114 654', threshold: 0.68 },
  // Epicenter 4 branches (~86% height)
  { d: 'M 49 690 L 22 706 L 8 698', threshold: 0.74 },
  { d: 'M 63 738 L 92 752 L 108 742', threshold: 0.78 },
  { d: 'M 67 836 L 94 820 L 112 830', threshold: 0.86 },
  { d: 'M 54 888 L 28 906 L 12 898', threshold: 0.9 },
];

function getThreshold(index: number, total: number): number {
  if (total <= 1) return 0.5;
  return 0.12 + (index / (total - 1)) * 0.76;
}

interface TectonicBranchProps {
  d: string;
  threshold: number;
  progress: MotionValue<number>;
  prefersReduced: boolean;
}

function TectonicBranch({
  d,
  threshold,
  progress,
  prefersReduced,
}: TectonicBranchProps) {
  const pathLength = useTransform(
    progress,
    [Math.max(0, threshold - 0.06), Math.min(1, threshold + 0.08)],
    [0, 1]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, threshold - 0.06), threshold, 1],
    [0, 0.95, 0.78]
  );

  return (
    <g>
      {/* Carved unlit micro-crack groove */}
      <path
        d={d}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Glowing fracture vein lighting up when the main quake crack reaches it */}
      <motion.path
        d={d}
        fill="none"
        stroke="url(#quakeEnergyGrad)"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        style={
          prefersReduced
            ? { pathLength: 1, opacity: 0.8 }
            : { pathLength, opacity }
        }
      />
    </g>
  );
}

interface QuakeEducationCardProps {
  item: EducationItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  prefersReduced: boolean;
}

function QuakeEducationCard({
  item,
  index,
  total,
  progress,
  prefersReduced,
}: QuakeEducationCardProps) {
  const threshold = getThreshold(index, total);
  const isLeft = index % 2 === 0;

  const glowOpacity = useTransform(
    progress,
    [threshold - 0.1, threshold + 0.02, threshold + 0.3],
    [0, 1, 0.7]
  );
  const cardOpacity = useTransform(
    progress,
    [threshold - 0.14, threshold + 0.02],
    [0.38, 1]
  );
  // Subtle tectonic shift settle as the crack splits open beside this milestone
  const shiftX = useTransform(
    progress,
    [threshold - 0.14, threshold + 0.02],
    [isLeft ? -14 : 14, 0]
  );
  const tilt = useTransform(
    progress,
    [threshold - 0.12, threshold - 0.02, threshold + 0.06],
    [isLeft ? -1.4 : 1.4, isLeft ? 0.6 : -0.6, 0]
  );

  return (
    <li className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-20">
      {/* Epicenter impact diamond node right on the jagged fissure */}
      <div className="absolute top-7 left-6 z-20 -translate-x-1/2 md:top-1/2 md:left-1/2 md:-translate-y-1/2">
        <div className="relative flex h-10 w-10 items-center justify-center">
          {/* Glowing cracked-earth halo */}
          <motion.span
            aria-hidden="true"
            style={prefersReduced ? { opacity: 1 } : { opacity: glowOpacity }}
            className="absolute inset-0 rotate-45 rounded-md border-2 border-[#00C2FF] bg-[#4263FF]/25 shadow-[0_0_24px_rgba(0,194,255,0.7),0_0_14px_rgba(255,51,78,0.5)]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[2px] rotate-45 rounded-[4px] border border-white/15 bg-[#080B14]"
          />
          <GraduationCap className="relative z-10 h-4 w-4 text-[#F5F7FF]" />
        </div>
      </div>

      {/* Alternating card */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { opacity: cardOpacity, x: shiftX, rotate: tilt }
        }
        className={`relative pl-14 md:pl-0 ${
          isLeft
            ? 'md:col-start-1 md:pr-2 md:text-right'
            : 'md:col-start-2 md:pl-2 md:text-left'
        }`}
      >
        <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151D30]/85 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#00C2FF]/50 hover:bg-[#151D30] sm:p-7">
          {/* Inner corner hairline fracture SVG accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 80"
            fill="none"
            className={`pointer-events-none absolute top-0 h-20 w-28 opacity-45 transition-opacity duration-300 group-hover:opacity-85 ${
              isLeft ? 'left-0' : 'right-0 -scale-x-100'
            }`}
          >
            <path
              d="M 0 18 L 28 24 L 42 12 L 68 20 L 82 6"
              stroke="rgba(0,194,255,0.35)"
              strokeWidth="1"
            />
            <path
              d="M 28 24 L 36 44 L 24 58"
              stroke="rgba(255,51,78,0.32)"
              strokeWidth="0.9"
            />
          </svg>

          {/* Subtle magma/cyan scroll glow */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { opacity: 0.45 } : { opacity: glowOpacity }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,51,78,0.12),rgba(0,194,255,0.08)_45%,transparent_72%)]"
          />

          <div
            className={`relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A1A9BA] ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="font-mono tabular-nums text-[#FF334E]">
              0{index + 1}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="font-medium text-[#00C2FF]">{item.level}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="font-mono tabular-nums">{item.period}</span>
          </div>

          <h3 className="font-display relative z-10 mt-2.5 text-xl font-bold tracking-tight text-[#F5F7FF]">
            {item.institution}
          </h3>

          {item.program && (
            <p className="relative z-10 mt-1 text-sm font-medium text-[#DCE4FF]">
              {item.program}
            </p>
          )}

          <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#A1A9BA]">
            {item.description}
          </p>
        </article>
      </motion.div>
    </li>
  );
}

export function EducationSection() {
  const { education } = usePortfolio();
  const crackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: crackRef,
    offset: ['start 72%', 'end 52%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    restDelta: 0.001,
  });

  const sparkTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const sparkOpacity = useTransform(
    smoothProgress,
    [0, 0.04, 0.96, 1],
    [0, 1, 1, 0.9]
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-x-clip border-t border-white/6 bg-[#0B0F1B]/38 py-24 sm:py-32"
    >
      {/* Subtle dark tectonic ground texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(66,99,255,0.08),transparent_58%),radial-gradient(circle_at_50%_75%,rgba(255,30,60,0.06),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered section title */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <AnimatedSectionHeading
            id="education-heading"
            kicker="Academic Background"
            title="My Educational Journey."
            accentWord="Journey"
            showDivider={false}
            className="flex flex-col items-center text-center"
          />
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#A1A9BA] sm:text-[15px]">
            Gulir untuk membuka retakan jejak pendidikan saya dari dasar hingga perguruan tinggi.
          </p>
        </div>

        {/* Cracked-earth seismic fissure timeline */}
        <div ref={crackRef} className="relative mt-20 pb-8">
          {/* Jagged SVG earthquake fissure (left-aligned on mobile, centered on desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 bottom-0 left-6 h-full w-24 -translate-x-1/2 overflow-visible md:left-1/2 md:w-32"
          >
            <defs>
              <linearGradient
                id="quakeEnergyGrad"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#4263FF" />
                <stop offset="48%" stopColor="#00C2FF" />
                <stop offset="82%" stopColor="#FF334E" />
                <stop offset="100%" stopColor="#FF7A59" />
              </linearGradient>

              <filter id="crackGlow" x="-60%" y="-20%" width="220%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dark carved trench behind the crack (gives physical depth like split rock) */}
            <path
              d={MAIN_CRACK_PATH}
              fill="none"
              stroke="#03040A"
              strokeWidth="9"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            {/* Dim unlit crack rim outline */}
            <path
              d={MAIN_CRACK_PATH}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.8"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />

            {/* Side branching micro-fractures lighting up sequentially */}
            {BRANCH_FRACTURES.map((branch, idx) => (
              <TectonicBranch
                key={idx}
                d={branch.d}
                threshold={branch.threshold}
                progress={smoothProgress}
                prefersReduced={Boolean(prefersReduced)}
              />
            ))}

            {/* Glowing seismic magma/electric fissure core growing downward with scroll */}
            <motion.path
              d={MAIN_CRACK_PATH}
              fill="none"
              stroke="url(#quakeEnergyGrad)"
              strokeWidth="3.2"
              strokeLinecap="square"
              strokeLinejoin="miter"
              filter="url(#crackGlow)"
              style={
                prefersReduced
                  ? { pathLength: 1 }
                  : { pathLength: smoothProgress }
              }
            />
            {/* Hot inner white-cyan lightning vein */}
            <motion.path
              d={MAIN_CRACK_PATH}
              fill="none"
              stroke="#F5F7FF"
              strokeOpacity="0.85"
              strokeWidth="1.1"
              strokeLinecap="square"
              strokeLinejoin="miter"
              style={
                prefersReduced
                  ? { pathLength: 1 }
                  : { pathLength: smoothProgress }
              }
            />
          </svg>

          {/* Traveling seismic epicenter spark riding the crack tip */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ top: sparkTop, opacity: sparkOpacity }}
              className="pointer-events-none absolute left-6 z-30 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
            >
              <span className="block h-4 w-4 rotate-45 rounded-[2px] bg-[#F5F7FF] shadow-[0_0_18px_5px_rgba(255,51,78,0.85),0_0_32px_10px_rgba(0,194,255,0.75)]" />
            </motion.div>
          )}

          {/* Education cards aligned along the fault line */}
          <ol className="relative space-y-12 md:space-y-16">
            {education.map((item, idx) => (
              <QuakeEducationCard
                key={item.id}
                item={item}
                index={idx}
                total={education.length}
                progress={smoothProgress}
                prefersReduced={Boolean(prefersReduced)}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
