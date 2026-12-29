import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export interface NavItem {
  id: string;
  label: string;
  moodColor: string;
  eyeExpr: 'happy' | 'curious' | 'excited' | 'chill' | 'focused' | 'love';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', moodColor: '#00C2FF', eyeExpr: 'happy' },
  { id: 'about', label: 'About', moodColor: '#4263FF', eyeExpr: 'curious' },
  { id: 'skills', label: 'Skills', moodColor: '#2CE0B8', eyeExpr: 'excited' },
  { id: 'experience', label: 'Experience', moodColor: '#F6C85F', eyeExpr: 'chill' },
  { id: 'projects', label: 'Projects', moodColor: '#FF334E', eyeExpr: 'focused' },
];

/**
 * Adorable cute floating mascot character peeking above the hovered / active nav button
 * (inspired by Video 3's playful white navbar buddy).
 */
function CuteNavMascot({
  moodColor,
  eyeExpr,
  isHovering,
}: {
  moodColor: string;
  eyeExpr: NavItem['eyeExpr'];
  isHovering: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      layoutId="cuteNavMascot"
      transition={{ type: 'spring', stiffness: 460, damping: 28, mass: 0.7 }}
      aria-hidden="true"
      className="pointer-events-none absolute -top-[27px] left-1/2 z-30 -translate-x-1/2 select-none"
    >
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                y: isHovering ? [0, -5, 0] : [0, -2.5, 0],
                rotate: isHovering ? [0, -8, 8, 0] : [0, -3, 3, 0],
              }
        }
        transition={{
          duration: isHovering ? 0.55 : 2.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative flex flex-col items-center"
      >
        {/* Tiny cute glowing antenna/sparkle */}
        <motion.span
          animate={prefersReduced ? undefined : { scale: [0.85, 1.25, 0.85] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ backgroundColor: moodColor, boxShadow: `0 0 8px ${moodColor}` }}
          className="mb-[1px] h-1.5 w-1.5 rounded-full"
        />

        {/* Chubby rounded white ghost/robot mascot head */}
        <svg
          width="34"
          height="24"
          viewBox="0 0 34 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
        >
          {/* Cute ears / nubs */}
          <circle cx="8" cy="7" r="4" fill="#F5F7FF" />
          <circle cx="26" cy="7" r="4" fill="#F5F7FF" />
          <circle cx="8" cy="7" r="1.8" fill={moodColor} fillOpacity="0.65" />
          <circle cx="26" cy="7" r="1.8" fill={moodColor} fillOpacity="0.65" />

          {/* Main squishy body */}
          <path
            d="M4 17 C4 9.5, 9.5 4, 17 4 C24.5 4, 30 9.5, 30 17 L30 22 C30 23.2, 28.5 23.6, 27.6 22.8 C25.6 21, 23 23.2, 21.2 21.8 C19 20.2, 15 20.2, 12.8 21.8 C11 23.2, 8.4 21, 6.4 22.8 C5.5 23.6, 4 23.2, 4 22 Z"
            fill="#F5F7FF"
          />

          {/* Rosy cute cheeks */}
          <ellipse cx="9.6" cy="14.8" rx="2.1" ry="1.2" fill="#FF7AA2" fillOpacity="0.55" />
          <ellipse cx="24.4" cy="14.8" rx="2.1" ry="1.2" fill="#FF7AA2" fillOpacity="0.55" />

          {/* Expressive animated eyes */}
          {eyeExpr === 'excited' || eyeExpr === 'love' ? (
            <>
              <path
                d="M11 12.4 L12.8 10.6 L14.6 12.4"
                stroke="#080B14"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.4 12.4 L21.2 10.6 L23 12.4"
                stroke="#080B14"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <motion.ellipse
                cx="12.6"
                cy="12.2"
                rx="1.8"
                ry="2.2"
                fill="#080B14"
                animate={
                  prefersReduced
                    ? undefined
                    : { scaleY: [1, 1, 0.12, 1, 1] }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  times: [0, 0.45, 0.5, 0.55, 1],
                }}
              />
              <motion.ellipse
                cx="21.4"
                cy="12.2"
                rx="1.8"
                ry="2.2"
                fill="#080B14"
                animate={
                  prefersReduced
                    ? undefined
                    : { scaleY: [1, 1, 0.12, 1, 1] }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  times: [0, 0.45, 0.5, 0.55, 1],
                }}
              />
              {/* Tiny eye catchlight sparkle */}
              <circle cx="13.2" cy="11.3" r="0.6" fill="#FFFFFF" />
              <circle cx="22" cy="11.3" r="0.6" fill="#FFFFFF" />
            </>
          )}

          {/* Cute tiny smile */}
          <path
            d={
              eyeExpr === 'curious'
                ? 'M15.4 15.2 Q17 14.3 18.6 15.2'
                : 'M14.8 14.8 Q17 16.9 19.2 14.8'
            }
            stroke="#080B14"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { profile } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Mascot follows hovered link, falling back to currently active section
  const mascotTargetId =
    hoveredId ??
    (NAV_ITEMS.some((n) => n.id === activeSection)
      ? activeSection
      : activeSection === 'contact'
      ? 'contact'
      : 'home');

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-5 sm:px-6 sm:pt-6">
      <div
        onMouseLeave={() => setHoveredId(null)}
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 rounded-full px-5 transition-all duration-300 sm:h-[60px] sm:px-6 ${
          scrolled
            ? 'border border-white/14 bg-[#080B14]/84 shadow-[0_12px_44px_rgba(0,0,0,0.52)] backdrop-blur-xl'
            : 'border border-white/10 bg-[#101727]/62 backdrop-blur-md'
        }`}
      >
        {/* Zone 1: Single-element brand monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home');
          }}
          aria-label={`${profile.name} — Back to top`}
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#F5F7FF] transition-colors hover:text-[#00C2FF]"
        >
          {profile.initials}
        </a>

        {/* Zone 2: 5 clean single-line navigation links with cute sliding mascot */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const showMascot = mascotTargetId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive || hoveredId === item.id
                    ? 'text-[#F5F7FF]'
                    : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                }`}
              >
                {showMascot && (
                  <CuteNavMascot
                    moodColor={item.moodColor}
                    eyeExpr={item.eyeExpr}
                    isHovering={hoveredId === item.id}
                  />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#4263FF] to-[#00C2FF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (Contact) with mascot support & mobile trigger */}
        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            onMouseEnter={() => setHoveredId('contact')}
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('contact');
            }}
            className={`relative hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 md:inline-flex ${
              activeSection === 'contact'
                ? 'bg-[#00C2FF] text-[#080B14] shadow-[0_0_24px_rgba(0,194,255,0.3)]'
                : 'bg-[#4263FF] text-[#F5F7FF] shadow-[0_0_20px_rgba(66,99,255,0.28)] hover:bg-[#5271FF]'
            }`}
          >
            {mascotTargetId === 'contact' && (
              <CuteNavMascot
                moodColor="#FF7AA2"
                eyeExpr="love"
                isHovering={hoveredId === 'contact'}
              />
            )}
            <span>Contact</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F5F7FF] transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/12 bg-[#080B14]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4263FF]/18 text-[#F5F7FF]'
                        : 'text-[#A1A9BA] hover:bg-white/5 hover:text-[#F5F7FF]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-[#4263FF] to-[#00C2FF]" />
                    )}
                  </a>
                );
              })}
              <a
                href="#certificates"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('certificates');
                }}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                  activeSection === 'certificates'
                    ? 'bg-[#4263FF]/18 text-[#F5F7FF]'
                    : 'text-[#A1A9BA] hover:bg-white/5 hover:text-[#F5F7FF]'
                }`}
              >
                <span>Certificates</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('contact');
                }}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#4263FF] px-5 text-sm font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
              >
                Contact
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
