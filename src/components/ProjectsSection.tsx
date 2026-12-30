import { ChangeEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  ImagePlus,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { SafeImage } from './SafeImage';
import { AnimatedSectionHeading } from './AnimatedHeading';

const PROJECT_IMAGES_STORAGE_KEY = 'ar_portfolio_project_images_v1';

export function ProjectsSection() {
  const { projects, openEditor, isEditorUnlocked } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROJECT_IMAGES_STORAGE_KEY);
      if (saved) {
        setCustomImages(JSON.parse(saved));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const getImage = (project: ProjectItem) =>
    customImages[project.id] || project.image;

  const handleProjectImageSwap = (
    projectId: string,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/') || file.size > 4 * 1024 * 1024) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const next = { ...customImages, [projectId]: reader.result };
        setCustomImages(next);
        try {
          localStorage.setItem(PROJECT_IMAGES_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Storage quota exceeded; keep preview in state
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip border-t border-white/6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <AnimatedSectionHeading
            id="projects-heading"
            kicker="Portfolio"
            title="Selected Works."
            accentWord="Works"
          />

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#A1A9BA] lg:text-right">
              Some projects and creative explorations that represent my journey. Visual bersifat konseptual dan dapat diganti dengan dokumentasi asli.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openEditor('projects')}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#151D30] px-4 text-xs font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
              >
                <Plus className="h-3.5 w-3.5 text-[#00C2FF]" />
                <span>Tambah Proyek</span>
              </button>

              {/* Functional segmented view toggle (Grid vs Editorial Index List) */}
              <div
                role="group"
                aria-label="Mode tampilan proyek"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#101727] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#4263FF] text-[#F5F7FF]'
                      : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-pressed={viewMode === 'index'}
                  className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    viewMode === 'index'
                      ? 'bg-[#4263FF] text-[#F5F7FF]'
                      : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {viewMode === 'index' ? (
          /* Video 2 inspired full-width kinetic hover-sweep Selected Work rows */
          <div className="mt-12 divide-y divide-white/10 border-t border-b border-white/10">
            {projects.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden px-4 py-8 text-left transition-colors sm:flex-row sm:items-center sm:px-7 sm:py-10"
              >
                {/* Hover wipe backdrop */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#4263FF]/22 via-[#00C2FF]/14 to-[#FF1E3C]/12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />

                <div className="relative z-10 flex items-baseline gap-5">
                  <span className="font-mono text-xs tabular-nums text-[#00C2FF]">
                    {project.number}
                  </span>
                  <div>
                    <h3 className="font-editorial text-2xl font-medium italic text-[#F5F7FF] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#A1A9BA]">
                      {project.category} · {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-4 self-end sm:self-center">
                  <span className="hidden font-mono text-xs tabular-nums text-[#A1A9BA] sm:inline">
                    {project.year}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/70 text-[#F5F7FF] transition-all duration-300 group-hover:border-[#00C2FF] group-hover:bg-[#4263FF]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
        /* Asymmetric editorial Bento grid */
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {projects.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                aria-label={`Lihat detail proyek ${project.title}`}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#151D30]/75 transition-all duration-300 hover:-translate-y-1 hover:border-[#4263FF]/50 hover:shadow-[0_24px_70px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[#00C2FF] ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                {/* Media container with hover zoom & measured scrim */}
                <div
                  className={`relative w-full overflow-hidden bg-[#080B14] ${
                    isWide ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-[5/4]'
                  }`}
                >
                  <SafeImage
                    src={getImage(project)}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/90 via-[#080B14]/25 to-transparent" />

                  {/* Animated project number */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#F5F7FF] transition-transform duration-300 group-hover:translate-x-1">
                      {project.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/65 text-[#F5F7FF] backdrop-blur-md transition-all duration-300 group-hover:border-[#00C2FF]/60 group-hover:bg-[#4263FF]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  {/* Subtle unboxed category line overlaid on scrim */}
                  <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center gap-x-2 text-xs text-[#DCE4FF]">
                    <span>{project.category}</span>
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#A1A9BA]">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F7FF] transition-colors group-hover:text-[#00C2FF]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A9BA]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-4">
                    <p className="text-xs text-[#A1A9BA]">
                      {project.technologies.join(' · ')}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#00C2FF]">
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        )}
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#04060B]/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-white/12 bg-[#101727] shadow-[0_30px_100px_rgba(0,0,0,0.75)]"
            >
              {/* Modal header media */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080B14]">
                <SafeImage
                  src={getImage(selectedProject)}
                  alt={selectedProject.imageAlt}
                  fallbackLabel={selectedProject.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101727] via-[#101727]/25 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/80 text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute right-6 bottom-4 left-6 flex flex-wrap items-end justify-between gap-3">
                  <p className="text-xs text-[#A1A9BA]">
                    {selectedProject.visualNote}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const id = selectedProject.id;
                        setSelectedProject(null);
                        openEditor('projects', id);
                      }}
                      className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/18 bg-[#080B14]/80 px-3 text-xs font-medium text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF]/60"
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#00C2FF]" />
                      <span>Edit Proyek</span>
                    </button>
                    {isEditorUnlocked && (
                      <label
                        htmlFor={`modal-swap-${selectedProject.id}`}
                        className="inline-flex min-h-[34px] cursor-pointer shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/18 bg-[#080B14]/80 px-3 text-xs font-medium text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF]/60"
                      >
                        <ImagePlus className="h-3.5 w-3.5 text-[#00C2FF]" />
                        <span>Ganti Thumbnail</span>
                      </label>
                    )}
                  </div>
                  <input
                    id={`modal-swap-${selectedProject.id}`}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleProjectImageSwap(selectedProject.id, e)
                    }
                    className="sr-only"
                  />
                </div>
              </div>

              {/* Modal body */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-2.5 text-xs text-[#A1A9BA]">
                  <span className="font-mono tabular-nums text-[#00C2FF]">
                    Project {selectedProject.number}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">
                    {selectedProject.year}
                  </span>
                </div>

                <h3
                  id="modal-project-title"
                  className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F5F7FF] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A9BA] sm:text-[15px]">
                  {selectedProject.fullDescription}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/8 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F5F7FF]">
                      Highlight &amp; Scope
                    </h4>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A1A9BA] sm:text-[13px]">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C2FF]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F5F7FF]">
                      Teknologi &amp; Pendekatan
                    </h4>
                    <p className="mt-3 text-sm text-[#DCE4FF]">
                      {selectedProject.technologies.join(' · ')}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={selectedProject.githubUrl}
                        target={
                          selectedProject.githubUrl.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60 hover:bg-[#00C2FF]/10"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub Repo</span>
                      </a>

                      <a
                        href={selectedProject.liveDemoUrl}
                        onClick={(e) => {
                          if (selectedProject.liveDemoUrl === '#') {
                            e.preventDefault();
                          } else if (selectedProject.liveDemoUrl === '#home') {
                            e.preventDefault();
                            setSelectedProject(null);
                            document
                              .getElementById('home')
                              ?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        target={
                          selectedProject.liveDemoUrl.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>
                          {selectedProject.liveDemoUrl === '#'
                            ? 'Demo (Segera)'
                            : 'Live Demo'}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
