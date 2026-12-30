import { ArrowUp, FileText, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  const { profile } = usePortfolio();
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialItems = CONTACT_INFO.filter((item) =>
    ['email', 'instagram', 'linkedin', 'github'].includes(item.id)
  );

  return (
    <footer className="border-t border-white/8 bg-[#080B14]/65 py-14 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-[#F5F7FF]">
              {profile.name}
            </p>
            <p className="mt-1.5 text-sm text-[#A1A9BA]">
              Designed &amp; Developed with Creativity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#00C2FF]/40 bg-[#00C2FF]/10 px-5 text-xs font-semibold text-[#00C2FF] transition-all duration-200 hover:border-[#00C2FF] hover:bg-[#00C2FF]/18"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View CV</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-[#101727] px-5 text-xs font-semibold text-[#F5F7FF] transition-all duration-200 hover:border-[#00C2FF]/50 hover:text-[#00C2FF]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A1A9BA]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="transition-colors hover:text-[#F5F7FF]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialItems.map((item) => {
              const Icon =
                item.id === 'email'
                  ? Mail
                  : item.id === 'instagram'
                  ? Instagram
                  : item.id === 'linkedin'
                  ? Linkedin
                  : Github;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/50 hover:text-[#F5F7FF]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-xs text-[#A1A9BA]/80">
          &copy; {year} {profile.name}. All rights reserved.
        </p>

        {/* Signature oversized architectural wordmark inspired by Video 1 */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden border-t border-white/6 pt-6 select-none"
        >
          <p className="font-display animate-gradient-flow bg-gradient-to-r from-white/[0.16] via-[#4263FF]/32 to-[#00C2FF]/22 bg-clip-text text-center text-[clamp(2.4rem,10.5vw,9.5rem)] leading-[0.86] font-bold tracking-[-0.04em] whitespace-nowrap text-transparent uppercase">
            {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
