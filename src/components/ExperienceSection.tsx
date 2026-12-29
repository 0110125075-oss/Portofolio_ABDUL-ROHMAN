import { MouseEvent, useState } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CalendarDays,
  Crown,
  HandHeart,
  HeartHandshake,
  Megaphone,
  Mic,
  Plus,
  Rocket,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ExperienceItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';
import { playCuteCardSound, playSoftSwingTick } from '../utils/cuteSounds';

interface BadgeTheme {
  strap: string;
  accent: string;
  borderHover: string;
  glow: string;
  code: string;
}

const BADGE_THEMES: Record<ExperienceItem['icon'], BadgeTheme> = {
  mic: {
    strap: 'from-[#00C2FF] via-[#4263FF] to-[#1D2B64]',
    accent: '#00C2FF',
    borderHover: 'group-hover:border-[#00C2FF]/60',
    glow: 'from-[#00C2FF]/18 via-transparent to-transparent',
    code: 'MC',
  },
  crown: {
    strap: 'from-[#F6C85F] via-[#4263FF] to-[#162040]',
    accent: '#F6C85F',
    borderHover: 'group-hover:border-[#F6C85F]/55',
    glow: 'from-[#F6C85F]/16 via-transparent to-transparent',
    code: 'LD',
  },
  rocket: {
    strap: 'from-[#FF334E] via-[#4263FF] to-[#0E162B]',
    accent: '#FF334E',
    borderHover: 'group-hover:border-[#FF334E]/60',
    glow: 'from-[#FF334E]/18 via-transparent to-transparent',
    code: 'PO',
  },
  megaphone: {
    strap: 'from-[#4263FF] via-[#00C2FF] to-[#121A35]',
    accent: '#4263FF',
    borderHover: 'group-hover:border-[#4263FF]/65',
    glow: 'from-[#4263FF]/20 via-transparent to-transparent',
    code: 'BA',
  },
  shield: {
    strap: 'from-[#00C2FF] via-[#FF334E] to-[#141A32]',
    accent: '#00C2FF',
    borderHover: 'group-hover:border-[#00C2FF]/60',
    glow: 'from-[#00C2FF]/16 via-transparent to-transparent',
    code: 'SC',
  },
  calendar: {
    strap: 'from-[#7C5CFF] via-[#4263FF] to-[#121830]',
    accent: '#8B7BFF',
    borderHover: 'group-hover:border-[#8B7BFF]/60',
    glow: 'from-[#7C5CFF]/18 via-transparent to-transparent',
    code: 'EV',
  },
  heart: {
    strap: 'from-[#FF334E] via-[#00C2FF] to-[#151D30]',
    accent: '#FF5C75',
    borderHover: 'group-hover:border-[#FF5C75]/60',
    glow: 'from-[#FF334E]/16 via-transparent to-transparent',
    code: 'VL',
  },
  hands: {
    strap: 'from-[#2CE0B8] via-[#4263FF] to-[#121B32]',
    accent: '#2CE0B8',
    borderHover: 'group-hover:border-[#2CE0B8]/55',
    glow: 'from-[#2CE0B8]/16 via-transparent to-transparent',
    code: 'HM',
  },
  book: {
    strap: 'from-[#6C8BFF] via-[#00C2FF] to-[#101727]',
    accent: '#6C8BFF',
    borderHover: 'group-hover:border-[#6C8BFF]/60',
    glow: 'from-[#6C8BFF]/18 via-transparent to-transparent',
    code: 'ED',
  },
};

function ExperienceIcon({ icon }: { icon: ExperienceItem['icon'] }) {
  switch (icon) {
    case 'mic':
      return <Mic className="h-5 w-5" />;
    case 'crown':
      return <Crown className="h-5 w-5" />;
    case 'rocket':
      return <Rocket className="h-5 w-5" />;
    case 'megaphone':
      return <Megaphone className="h-5 w-5" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" />;
    case 'calendar':
      return <CalendarDays className="h-5 w-5" />;
    case 'heart':
      return <HeartHandshake className="h-5 w-5" />;
    case 'hands':
      return <HandHeart className="h-5 w-5" />;
    case 'book':
      return <BookOpen className="h-5 w-5" />;
  }
}

/**
 * Unique subtle ambient micro-animation inside each ID card tailored to its role.
 */
function RoleMicroAnimation({
  icon,
  color,
  prefersReduced,
}: {
  icon: ExperienceItem['icon'];
  color: string;
  prefersReduced: boolean;
}) {
  if (prefersReduced) return null;

  switch (icon) {
    case 'mic':
      // Live equalizer soundwaves
      return (
        <div
          aria-hidden="true"
          className="flex h-6 items-end gap-[3px] opacity-75 group-hover:opacity-100"
        >
          {[0.45, 0.9, 0.6, 1, 0.5].map((h, i) => (
            <motion.span
              key={i}
              animate={{ scaleY: [0.35, h, 0.45, h * 0.8, 0.35] }}
              transition={{
                duration: 1.4 + i * 0.14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: color, transformOrigin: 'bottom' }}
              className="h-5 w-[3px] rounded-full"
            />
          ))}
        </div>
      );

    case 'crown':
      // Gentle radiating halo ring for leadership
      return (
        <div aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
          <motion.span
            animate={{ scale: [0.7, 1.5], opacity: [0.85, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            style={{ borderColor: color }}
            className="absolute inset-0 rounded-full border"
          />
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            style={{ borderColor: `${color}66` }}
            className="h-5 w-5 rounded-md border border-dashed"
          />
        </div>
      );

    case 'rocket':
      // Precision diagonal launch streaks
      return (
        <div aria-hidden="true" className="relative h-6 w-10 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ x: [-12, 44], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.6,
                delay: i * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: color, top: `${4 + i * 7}px` }}
              className="absolute h-[2px] w-4 rounded-full"
            />
          ))}
        </div>
      );

    case 'megaphone':
      // Expanding broadcast arcs
      return (
        <div aria-hidden="true" className="relative flex h-6 w-8 items-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.2, 0.95, 0.2], x: [0, 3, 0] }}
              transition={{
                duration: 1.7,
                delay: i * 0.22,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ borderColor: color, width: `${8 + i * 7}px`, height: `${8 + i * 7}px` }}
              className="absolute left-1 rounded-full border-r-2"
            />
          ))}
        </div>
      );

    case 'shield':
      // Sweeping radar ring
      return (
        <div aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            style={{ borderTopColor: color, borderRightColor: `${color}33` }}
            className="h-5 w-5 rounded-full border-2 border-transparent"
          />
          <span
            style={{ backgroundColor: color }}
            className="absolute h-1.5 w-1.5 rounded-full"
          />
        </div>
      );

    case 'calendar':
      // Animated stage spotlights
      return (
        <div aria-hidden="true" className="flex h-6 items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
              transition={{
                duration: 1.6,
                delay: i * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: color }}
              className="h-2.5 w-2.5 rounded-sm"
            />
          ))}
        </div>
      );

    case 'heart':
      // Warm gentle concentric pulse
      return (
        <div aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              animate={{ scale: [0.45, 1.35], opacity: [0.8, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.85,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              style={{ borderColor: color }}
              className="absolute inset-0 rounded-full border"
            />
          ))}
          <span
            style={{ backgroundColor: color }}
            className="h-2 w-2 rounded-full"
          />
        </div>
      );

    case 'hands':
      // Rising care sparkles
      return (
        <div aria-hidden="true" className="relative flex h-6 w-8 items-end justify-between">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -14], opacity: [0, 1, 0] }}
              transition={{
                duration: 2.1,
                delay: i * 0.5,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              style={{ backgroundColor: color }}
              className="h-1.5 w-1.5 rounded-full"
            />
          ))}
        </div>
      );

    case 'book':
      // Gentle floating page lines
      return (
        <div aria-hidden="true" className="flex h-6 flex-col justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ scaleX: [0.55, 1, 0.55], opacity: [0.4, 0.95, 0.4] }}
              transition={{
                duration: 2.2,
                delay: i * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: color, transformOrigin: 'left' }}
              className="block h-[2px] w-7 rounded-full"
            />
          ))}
        </div>
      );
  }
}

interface LanyardCardProps {
  exp: ExperienceItem;
  index: number;
  initials: string;
  prefersReduced: boolean;
  soundEnabled: boolean;
}

function LanyardExperienceCard({
  exp,
  index,
  initials,
  prefersReduced,
  soundEnabled,
}: LanyardCardProps) {
  const theme = BADGE_THEMES[exp.icon];
  const swingControls = useAnimationControls();
  const [hovered, setHovered] = useState(false);
  const [popPulse, setPopPulse] = useState(0);

  // Subtle natural sway offset per badge so the rack feels alive
  const idleTilt = index % 2 === 0 ? -0.9 : 0.9;

  const triggerBounceSwing = (direction: number) => {
    if (prefersReduced) return;
    swingControls.start({
      rotate: [0, direction * 9, direction * -6.5, direction * 3.8, direction * -1.6, 0],
      y: [0, 8, -4, 3, -1, 0],
      transition: {
        duration: 1.05,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  };

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    setHovered(true);
    const rect = event.currentTarget.getBoundingClientRect();
    const enterFromLeft = event.clientX - rect.left < rect.width / 2;
    triggerBounceSwing(enterFromLeft ? 1 : -1);
    if (soundEnabled) playSoftSwingTick(index);
  };

  const handleTap = () => {
    triggerBounceSwing(index % 2 === 0 ? 1 : -1);
    setPopPulse((prev) => prev + 1);
    if (soundEnabled) playCuteCardSound(exp.icon);
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative flex flex-col items-center pt-10"
    >
      {/* Hanging pendulum pivot assembly anchored right at the top rail */}
      <motion.div
        animate={swingControls}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setHovered(false)}
        onClick={handleTap}
        style={{ transformOrigin: '50% -36px' }}
        whileTap={prefersReduced ? undefined : { scale: 0.985 }}
        className="group relative w-full cursor-pointer"
      >
        {/* Subtle idle hanging motion layer */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  rotate: hovered
                    ? 0
                    : [idleTilt, -idleTilt, idleTilt],
                }
          }
          transition={{
            duration: 5.5 + (index % 3) * 0.9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '50% -36px' }}
          className="relative flex flex-col items-center"
        >
          {/* Top anchor grommet dot attached to horizontal hanging rail */}
          <div
            aria-hidden="true"
            className="absolute -top-11 left-1/2 z-20 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-[#080B14]"
          >
            <span
              style={{ backgroundColor: theme.accent }}
              className="h-1.5 w-1.5 rounded-full"
            />
          </div>

          {/* Woven fabric lanyard strap */}
          <div
            aria-hidden="true"
            className={`absolute -top-9 left-1/2 h-9 w-5 -translate-x-1/2 rounded-b-sm bg-gradient-to-b ${theme.strap} opacity-85 shadow-md`}
          >
            <div className="h-full w-full bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_4px)]" />
          </div>

          {/* Metallic swivel clasp clip */}
          <div
            aria-hidden="true"
            className="relative z-20 -mb-2 flex h-4 w-7 items-center justify-center rounded-md border border-white/30 bg-gradient-to-b from-[#DCE4FF]/60 to-[#475569]/80 shadow-md"
          >
            <span className="h-1 w-3.5 rounded-full bg-[#080B14]/80" />
          </div>

          {/* Glossy hanging Experience ID Card */}
          <article
            className={`relative flex min-h-[296px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#151D30]/90 p-6 shadow-[0_22px_54px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300 ${theme.borderHover} group-hover:bg-[#151D30] group-hover:shadow-[0_28px_68px_rgba(0,0,0,0.65)]`}
          >
            {/* Cute sound ripple flash when clicked */}
            {popPulse > 0 && !prefersReduced && (
              <motion.span
                key={popPulse}
                aria-hidden="true"
                initial={{ scale: 0.2, opacity: 0.7 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ borderColor: theme.accent }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
              />
            )}
            {/* Dynamic accent corner wash */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
            />

            {/* Top ID punched slot */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto mb-4 h-2 w-12 rounded-full border border-white/15 bg-[#080B14]/90 shadow-inner"
            />

            <div className="relative z-10 flex-1">
              {/* Header row: Role icon + unique animated role indicator */}
              <div className="flex items-center justify-between gap-3">
                <div
                  style={{ color: theme.accent, borderColor: `${theme.accent}44` }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border bg-[#080B14]/75 transition-transform duration-300 group-hover:scale-105"
                >
                  <ExperienceIcon icon={exp.icon} />
                </div>

                <RoleMicroAnimation
                  icon={exp.icon}
                  color={theme.accent}
                  prefersReduced={prefersReduced}
                />
              </div>

              <div className="mt-5 flex items-center gap-2 text-[11px] text-[#A1A9BA]">
                <span className="font-mono font-semibold tabular-nums" style={{ color: theme.accent }}>
                  {theme.code}-{String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums">{exp.period}</span>
              </div>

              <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#F5F7FF]">
                {exp.role}
              </h3>

              <p
                style={{ color: theme.accent }}
                className="mt-1 text-sm font-medium"
              >
                {exp.organization}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-[#A1A9BA]">
                {exp.description}
              </p>
            </div>

            {/* Bottom ID pass footer */}
            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/8 pt-3.5 text-[11px] text-[#A1A9BA]">
              <span>{exp.category}</span>
              <span className="font-mono tracking-[0.08em] text-[#F5F7FF]/60 uppercase">
                {initials} Pass
              </span>
            </div>
          </article>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function ExperienceSection() {
  const { experiences, profile, openEditor } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip border-t border-white/6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <AnimatedSectionHeading
            id="experience-heading"
            kicker="Leadership & Community"
            title="Experience & Journey."
            accentWord="Journey"
          />
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#A1A9BA] lg:text-right">
              Sentuh atau klik tiap ID card gantung untuk memantulkan ayunannya dan mendengar nada uniknya.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openEditor('experience')}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#151D30] px-4 text-xs font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
              >
                <Plus className="h-3.5 w-3.5 text-[#00C2FF]" />
                <span>Tambah</span>
              </button>
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                aria-pressed={soundEnabled}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-colors ${
                  soundEnabled
                    ? 'border-[#00C2FF]/45 bg-[#00C2FF]/12 text-[#00C2FF]'
                    : 'border-white/12 bg-[#151D30] text-[#A1A9BA] hover:text-[#F5F7FF]'
                }`}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Suara Aktif</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span>Suara Muted</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Subtle overhead hanging display rail on desktop */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-4 left-4 hidden h-[2px] rounded-full bg-gradient-to-r from-transparent via-white/22 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {experiences.map((exp, idx) => (
              <LanyardExperienceCard
                key={exp.id}
                exp={exp}
                index={idx}
                initials={profile.initials}
                prefersReduced={Boolean(prefersReduced)}
                soundEnabled={soundEnabled}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
