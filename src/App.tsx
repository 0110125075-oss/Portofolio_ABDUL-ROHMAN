import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ArchiveFoldersSection } from './components/ArchiveFoldersSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CoverSection } from './components/CoverSection';
import { DrivesSection } from './components/DrivesSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FluidCursorTrail } from './components/FluidCursorTrail';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import {
  EditorLauncherButton,
  PortfolioEditorDrawer,
} from './components/PortfolioEditorDrawer';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ShootingStarsBackground } from './components/ShootingStarsBackground';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProvider } from './context/PortfolioContext';

const OBSERVED_SECTIONS = [
  'home',
  'intro',
  'about',
  'education',
  'experience',
  'certificates',
  'skills',
  'projects',
  'contact',
];

function EditorialRibbon() {
  const phrase =
    'Identity · Information Systems · Web Development · UI/UX Design · Motion · ';
  const track = phrase.repeat(4);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-t border-b border-white/8 bg-gradient-to-r from-[#0A0F1F] via-[#131830] to-[#0A0F1F] py-4 select-none"
    >
      <div className="animate-marquee-slow flex w-max whitespace-nowrap text-xs font-semibold tracking-[0.18em] text-[#DCE4FF]/80 uppercase">
        <span>{track}</span>
        <span>{track}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'education') {
            setActiveSection('about');
          } else if (id === 'certificates') {
            setActiveSection('experience');
          } else if (id === 'intro') {
            setActiveSection('home');
          } else {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <div className="relative min-h-screen bg-[#080B14] text-[#F5F7FF]">
          <ShootingStarsBackground />
          <Preloader />
          <FluidCursorTrail />
          <Navbar activeSection={activeSection} />

          <main className="relative z-10">
            <CoverSection />
            <HeroSection onOpenResume={() => setResumeOpen(true)} />
            <AboutSection />
            <ArchiveFoldersSection />
            <DrivesSection />
            <EducationSection />
            <ExperienceSection />
            <CertificatesSection />
            <SkillsSection />
            <EditorialRibbon />
            <ProjectsSection />
            <ContactSection />
          </main>

          <div className="relative z-10">
            <Footer onOpenResume={() => setResumeOpen(true)} />
          </div>

          <EditorLauncherButton />
          <PortfolioEditorDrawer onOpenResume={() => setResumeOpen(true)} />
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </div>
      </PortfolioProvider>
    </MotionConfig>
  );
}
