import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';

interface FolderCardData {
  id: string;
  targetSection: string;
  count: number;
  title: string;
  subtitle: string;
  accentGradient: string;
  cards: { label: string; tag: string; tone: string }[];
}

export function ArchiveFoldersSection() {
  const { projects, experiences, skills } = usePortfolio();

  const ARCHIVE_FOLDERS: FolderCardData[] = [
    {
      id: 'folder-projects',
      targetSection: 'projects',
      count: projects.length,
      title: 'Projects',
      subtitle: 'Web, Aplikasi & Kreatif',
      accentGradient: 'from-[#4263FF]/35 via-[#00C2FF]/15 to-transparent',
      cards: projects.slice(0, 3).map((p, idx) => ({
        label: p.title,
        tag: p.category,
        tone:
          idx === 0
            ? 'from-[#1B2B5C] to-[#0E162B]'
            : idx === 1
            ? 'from-[#16344F] to-[#0D1A29]'
            : 'from-[#2A1D3D] to-[#120E1F]',
      })),
    },
    {
      id: 'folder-experience',
      targetSection: 'experience',
      count: experiences.length,
      title: 'Experience',
      subtitle: 'Organisasi, MC & Sosial',
      accentGradient: 'from-[#00C2FF]/30 via-[#4263FF]/15 to-transparent',
      cards: experiences.slice(0, 3).map((e, idx) => ({
        label: e.role,
        tag: e.organization,
        tone:
          idx === 0
            ? 'from-[#113148] to-[#0B1926]'
            : idx === 1
            ? 'from-[#2A1A2D] to-[#140E1A]'
            : 'from-[#1A2648] to-[#0D1426]',
      })),
    },
    {
      id: 'folder-certificates',
      targetSection: 'certificates',
      count: CERTIFICATES.length,
      title: 'Certificates',
      subtitle: 'Award, Event & Pelatihan',
      accentGradient: 'from-[#F6C85F]/30 via-[#00C2FF]/15 to-transparent',
      cards: CERTIFICATES.slice(0, 3).map((c, idx) => ({
        label: c.title,
        tag: c.categoryLabel,
        tone:
          idx === 0
            ? 'from-[#362C14] to-[#18140B]'
            : idx === 1
            ? 'from-[#172C52] to-[#0D172B]'
            : 'from-[#123834] to-[#0A1E1C]',
      })),
    },
    {
      id: 'folder-skills',
      targetSection: 'skills',
      count: skills.length,
      title: 'Skills',
      subtitle: 'Vibe Coding, Desain & Data',
      accentGradient: 'from-[#FF1E3C]/28 via-[#4263FF]/18 to-transparent',
      cards: [
        { label: 'Vibe Coding & Web', tag: 'HTML · CSS · Laravel', tone: 'from-[#2D1A26] to-[#140D15]' },
        { label: 'UI/UX & Visual', tag: 'Figma · Canva · Design', tone: 'from-[#1A244A] to-[#0D1326]' },
        { label: 'Data & HR Tools', tag: 'Excel · OrangeHRM', tone: 'from-[#11344A] to-[#0B1A26]' },
      ],
    },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="archive-heading"
      className="relative overflow-x-clip py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <AnimatedSectionHeading
            id="archive-heading"
            kicker="Quick Archive"
            title="Explore The Folders."
            accentWord="Folders"
          />
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A9BA]">
            Arahkan kursor pada folder untuk membuka pratinjau isi dan klik untuk langsung menuju bagian terkait.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {ARCHIVE_FOLDERS.map((folder, folderIdx) => (
            <motion.button
              key={folder.id}
              type="button"
              onClick={() => scrollTo(folder.targetSection)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: folderIdx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`Buka bagian ${folder.title}`}
              className="group relative flex h-[230px] w-full flex-col justify-end text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C2FF]"
            >
              {/* Folder back plate & top tab */}
              <div className="relative h-[176px] w-full">
                {/* Top-left folder tab */}
                <div
                  aria-hidden="true"
                  className="absolute -top-4 left-0 h-6 w-28 rounded-t-2xl border-t border-r border-l border-white/12 bg-[#141C30]"
                />
                {/* Back inner wall */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-tr-3xl rounded-br-3xl rounded-bl-3xl border border-white/10 bg-[#0D1322] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                />

                {/* Fanning inner preview cards peeking out on hover */}
                {folder.cards.map((card, cardIdx) => {
                  const restOffsets = [
                    'translate-y-2 rotate-[-3deg] scale-[0.9]',
                    'translate-y-0 rotate-[0deg] scale-[0.93]',
                    'translate-y-2 rotate-[3deg] scale-[0.9]',
                  ];
                  const hoverOffsets = [
                    'group-hover:-translate-y-16 group-hover:-translate-x-5 group-hover:-rotate-[9deg] group-hover:scale-100',
                    'group-hover:-translate-y-20 group-hover:rotate-[0deg] group-hover:scale-100',
                    'group-hover:-translate-y-16 group-hover:translate-x-5 group-hover:rotate-[9deg] group-hover:scale-100',
                  ];

                  return (
                    <div
                      key={card.label}
                      aria-hidden="true"
                      className={`absolute right-5 bottom-8 left-5 flex h-24 flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br p-3.5 shadow-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${card.tone} ${restOffsets[cardIdx]} ${hoverOffsets[cardIdx]}`}
                    >
                      <span className="truncate font-display text-xs font-semibold text-[#F5F7FF]">
                        {card.label}
                      </span>
                      <span className="truncate text-[10px] text-[#DCE4FF]/70">
                        {card.tag}
                      </span>
                    </div>
                  );
                })}

                {/* Translucent dark glass front folder flap */}
                <div
                  className="absolute inset-x-0 bottom-0 z-20 flex h-[142px] origin-bottom flex-col justify-between overflow-hidden rounded-3xl border border-white/14 bg-[#151D30]/82 p-6 shadow-[0_-4px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01] group-hover:border-[#00C2FF]/45"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Subtle top glossy sheen */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${folder.accentGradient}`}
                  />

                  <div className="relative z-10 flex items-start justify-between">
                    <span className="font-display text-4xl font-bold tabular-nums tracking-tight text-[#F5F7FF]">
                      {folder.count}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#080B14]/65 text-[#A1A9BA] transition-all duration-300 group-hover:border-[#00C2FF]/60 group-hover:bg-[#4263FF] group-hover:text-[#F5F7FF]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display text-lg font-bold text-[#F5F7FF]">
                      {folder.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#A1A9BA]">
                      {folder.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
