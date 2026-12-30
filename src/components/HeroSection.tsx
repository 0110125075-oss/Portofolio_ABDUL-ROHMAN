import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { TopographicBackground } from './TopographicBackground';
import { KineticHeroName, ScrambleKicker } from './AnimatedHeading';
import { IdentityRevealCard } from './IdentityRevealCard';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { profile } = usePortfolio();
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="intro"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-transparent pt-24 pb-12 sm:pt-28"
    >
      <TopographicBackground variant="hero" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 lg:px-8">
        {/* Split-screen editorial composition with matching vertical height */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Dominant editorial typography */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <ScrambleKicker text={profile.kicker} immediate className="mb-4" />

            <KineticHeroName
              as="h2"
              name={profile.name}
              className="font-display text-balance text-[clamp(2.85rem,6.6vw,5.25rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#F5F7FF]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, clipPath: 'inset(0 100% 0 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 0.78, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl"
            >
              <p className="font-display animate-gradient-flow text-balance bg-gradient-to-r from-[#F5F7FF] via-[#00C2FF] to-[#4263FF] bg-clip-text text-[clamp(1.35rem,2.7vw,2.15rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-transparent">
                {profile.headline}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#A1A9BA] sm:text-base"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#4263FF] px-7 py-3 text-sm font-semibold text-[#F5F7FF] shadow-[0_8px_32px_rgba(66,99,255,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5271FF] hover:shadow-[0_12px_36px_rgba(66,99,255,0.42)]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#00C2FF]/45 bg-[#00C2FF]/10 px-6 py-3 text-sm font-semibold text-[#00C2FF] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00C2FF] hover:bg-[#00C2FF]/18"
              >
                <FileText className="h-4 w-4" />
                <span>View CV</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-semibold text-[#F5F7FF] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00C2FF]/50 hover:bg-[#00C2FF]/10"
              >
                Let&apos;s Connect
              </button>
            </motion.div>

            {/* Quiet unboxed personal metadata */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A1A9BA] sm:text-[13px]"
            >
              <span>{profile.location}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{profile.roleLine}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>{profile.focusLine}</span>
            </motion.div>
          </div>

          {/* Right column: Interactive Miles Morales -> Real Portrait ID Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-center lg:col-span-5"
          >
            <IdentityRevealCard />
          </motion.div>
        </div>

        {/* Full-width anchor highlight strip below the hero split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/8 pt-7 sm:grid-cols-4"
        >
          {profile.anchorHighlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-[#A1A9BA]">{item.label}</p>
              <p className="font-display text-sm font-semibold text-[#F5F7FF] sm:text-[15px]">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="relative z-10 mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-1.5 text-xs text-[#A1A9BA] transition-colors hover:text-[#F5F7FF]"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.02] transition-colors group-hover:border-[#00C2FF]/50"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
