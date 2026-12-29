import { useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Flame,
  Layers,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { TopographicBackground } from './TopographicBackground';
import { AnimatedSectionHeading } from './AnimatedHeading';

interface StoryStop {
  id: string;
  step: string;
  kicker: string;
  title: string;
  body: string;
  meta: string[];
  icon: 'user' | 'compass' | 'layers' | 'flame';
  threshold: number;
  side: 'left' | 'right';
}

function buildStoryStops(name: string, aboutParagraphs: [string, string, string]): StoryStop[] {
  return [
    {
      id: 'who-i-am',
      step: '01',
      kicker: 'Identitas',
      title: `Perkenalkan, Saya ${name}.`,
      body: aboutParagraphs[0],
      meta: ['S1 Sistem Informasi', 'STT Terpadu Nurul Fikri'],
      icon: 'user',
      threshold: 0.12,
      side: 'left',
    },
    {
      id: 'passion',
      step: '02',
      kicker: 'Ketertarikan',
      title: 'Teknologi, Bisnis & Solusi Digital.',
      body: aboutParagraphs[1],
      meta: ['Information Systems', 'Technology', 'UI/UX', 'Web Development'],
      icon: 'compass',
      threshold: 0.36,
      side: 'right',
    },
    {
      id: 'character',
      step: '03',
      kicker: 'Gaya Kerja & Kehidupan',
      title: 'Senang Belajar, Kolaborasi & Aktif.',
      body: aboutParagraphs[2],
      meta: ['Pluit, Jakarta Utara', 'Hobi: Renang & Bulutangkis'],
      icon: 'layers',
      threshold: 0.62,
      side: 'left',
    },
    {
      id: 'next',
      step: '04',
      kicker: 'Fokus Saat Ini',
      title: 'Mengubah Ide Menjadi Karya Nyata.',
      body: 'Saat ini saya terus mengasah perpaduan pola pikir sistem informasi, pengembangan web modern, analisis data, dan desain antarmuka agar setiap proyek terasa rapi, relevan, dan berdampak.',
      meta: ['Open to Collaborate', 'Jakarta, Indonesia'],
      icon: 'flame',
      threshold: 0.84,
      side: 'right',
    },
  ];
}

function StopIcon({ icon }: { icon: StoryStop['icon'] }) {
  switch (icon) {
    case 'user':
      return <User className="h-4 w-4" />;
    case 'compass':
      return <Compass className="h-4 w-4" />;
    case 'layers':
      return <Layers className="h-4 w-4" />;
    case 'flame':
      return <Flame className="h-4 w-4" />;
  }
}

interface FuseNodeProps {
  stop: StoryStop;
  progress: MotionValue<number>;
  prefersReduced: boolean;
  onJumpToProjects: () => void;
}

function FuseStoryNode({
  stop,
  progress,
  prefersReduced,
  onJumpToProjects,
}: FuseNodeProps) {
  // Smooth scroll-linked illumination triggered as the glowing spark passes this node
  const nodeOpacity = useTransform(
    progress,
    [stop.threshold - 0.14, stop.threshold + 0.02],
    [0.36, 1]
  );
  const cardScale = useTransform(
    progress,
    [stop.threshold - 0.14, stop.threshold + 0.02],
    [0.97, 1]
  );
  const glowOpacity = useTransform(
    progress,
    [stop.threshold - 0.08, stop.threshold + 0.02, stop.threshold + 0.25],
    [0, 1, 0.72]
  );

  const isLeft = stop.side === 'left';

  return (
    <div className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-16">
      {/* Node marker right on the glowing central axis (mobile: left axis) */}
      <div className="absolute top-8 left-5 z-20 -translate-x-1/2 md:top-1/2 md:left-1/2 md:-translate-y-1/2">
        <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080B14] shadow-lg">
          {/* Outer illuminated ring that lights up when spark reaches this stop */}
          <motion.span
            aria-hidden="true"
            style={prefersReduced ? { opacity: 1 } : { opacity: glowOpacity }}
            className="absolute inset-0 rounded-full border-2 border-[#00C2FF] bg-[#4263FF]/20 shadow-[0_0_24px_rgba(0,194,255,0.65),0_0_10px_rgba(255,30,60,0.35)]"
          />
          <motion.span
            style={prefersReduced ? { opacity: 1 } : { opacity: nodeOpacity }}
            className="relative z-10 text-[#00C2FF]"
          >
            <StopIcon icon={stop.icon} />
          </motion.span>
        </div>
      </div>

      {/* Left or right alternating card slot */}
      <motion.article
        style={
          prefersReduced
            ? undefined
            : { opacity: nodeOpacity, scale: cardScale }
        }
        className={`relative pl-14 md:pl-0 ${
          isLeft
            ? 'md:col-start-1 md:pr-4 md:text-right'
            : 'md:col-start-2 md:pl-4 md:text-left'
        }`}
      >
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#151D30]/82 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#00C2FF]/45 hover:bg-[#151D30] sm:p-7">
          {/* Scroll-triggered soft edge glow */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { opacity: 0.5 } : { opacity: glowOpacity }}
            className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(0,194,255,0.16),transparent_62%)]"
          />

          {/* Connector tick pointing to central fuse axis on desktop */}
          <motion.span
            aria-hidden="true"
            style={prefersReduced ? { opacity: 1 } : { opacity: glowOpacity }}
            className={`pointer-events-none hidden h-[1.5px] w-10 bg-gradient-to-r from-[#4263FF] to-[#00C2FF] md:absolute md:top-1/2 md:block md:-translate-y-1/2 ${
              isLeft ? 'md:-right-10' : 'md:-left-10 rotate-180'
            }`}
          />

          <div
            className={`relative z-10 flex flex-wrap items-center gap-x-2.5 text-xs ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="font-mono tabular-nums text-[#00C2FF]">
              {stop.step}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="font-medium text-[#DCE4FF]">{stop.kicker}</span>
          </div>

          <h3 className="font-display relative z-10 mt-2.5 text-xl font-bold tracking-tight text-[#F5F7FF] sm:text-2xl">
            {stop.title}
          </h3>

          <p className="relative z-10 mt-3 text-sm leading-[1.72] text-[#A1A9BA]">
            {stop.body}
          </p>

          <div
            className={`relative z-10 mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/8 pt-4 text-xs text-[#DCE4FF]/80 ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            {stop.meta.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>

          {stop.id === 'next' && (
            <div
              className={`relative z-10 mt-5 flex ${
                isLeft ? 'md:justify-end' : 'md:justify-start'
              }`}
            >
              <button
                type="button"
                onClick={onJumpToProjects}
                className="group/btn inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-all duration-200 hover:bg-[#5271FF]"
              >
                <span>Lihat Karya Saya</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function AboutSection() {
  const { profile } = usePortfolio();
  const pathRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const storyStops = buildStoryStops(profile.name, profile.aboutParagraphs);

  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ['start 72%', 'end 55%'],
  });

  // Smooth inertia so the glowing fuse tracks scroll organically like liquid light
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const sparkTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const sparkOpacity = useTransform(smoothProgress, [0, 0.04, 0.96, 1], [0, 1, 1, 0.85]);

  const scrollToProjects = () => {
    document
      .getElementById('projects')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip border-t border-white/6 bg-[#101727]/40 py-24 sm:py-32"
    >
      <TopographicBackground variant="section" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered dynamic section header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <AnimatedSectionHeading
            id="about-heading"
            kicker="Get To Know Me Better."
            title="Beyond The Surface."
            accentWord="Surface"
            showDivider={false}
            className="flex flex-col items-center text-center"
          />

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A9BA] sm:text-[15px]">
            Gulir halaman ke bawah untuk menyalakan jalur sumbu cerita perjalanan dan ketertarikan saya.
          </p>

          {/* Compact unboxed profile fact bar so every core detail stays glanceable */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-b border-white/8 px-4 py-3.5 text-xs text-[#DCE4FF]/90">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#00C2FF]" />
              <span>{profile.name}</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>S1 Sistem Informasi, STT-NF</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#4263FF]" />
              <span>Pluit, Jakarta Utara</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>Renang &amp; Bulutangkis</span>
          </div>
        </div>

        {/* Scroll-lit glowing fuse / axis journey */}
        <div ref={pathRef} className="relative mt-20 pb-6">
          {/* Unlit baseline rail (mobile: left-5, desktop: center) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-[2px] -translate-x-1/2 rounded-full bg-white/10 md:left-1/2"
          />

          {/* Lit glowing fuse beam growing downward with scroll */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? { scaleY: 1 }
                : { scaleY: smoothProgress }
            }
            className="absolute top-2 bottom-2 left-5 w-[3px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-[#4263FF] via-[#00C2FF] to-[#FF334E] shadow-[0_0_22px_rgba(0,194,255,0.75),0_0_10px_rgba(66,99,255,0.55)] will-change-transform md:left-1/2"
          />

          {/* Bright burning spark traveling precisely at the leading tip of the fuse */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ top: sparkTop, opacity: sparkOpacity }}
              className="pointer-events-none absolute left-5 z-30 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
            >
              <span className="block h-4 w-4 rounded-full bg-[#F5F7FF] shadow-[0_0_16px_4px_rgba(0,194,255,0.95),0_0_36px_10px_rgba(66,99,255,0.7),0_0_46px_12px_rgba(255,51,78,0.45)]" />
            </motion.div>
          )}

          {/* Alternating story stops connected to the glowing axis */}
          <div className="space-y-12 md:space-y-16">
            {storyStops.map((stop) => (
              <FuseStoryNode
                key={stop.id}
                stop={stop}
                progress={smoothProgress}
                prefersReduced={Boolean(prefersReduced)}
                onJumpToProjects={scrollToProjects}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
