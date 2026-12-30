import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart3,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  FileSpreadsheet,
  HeartHandshake,
  Lightbulb,
  Palette,
  PenTool,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Clock,
  MessageCircle,
  Target,
  Braces,
  Layers,
  Terminal,
  LayoutTemplate,
  Compass,
  Crown,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SkillCategoryKey,
  SkillItem,
} from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';
import { playSoftSwingTick } from '../utils/cuteSounds';

const SKILL_LEVELS_KEY = 'ar_portfolio_skill_levels_v1';

const CATEGORY_COLORS: Record<SkillCategoryKey, { accent: string; ring: string; glow: string }> = {
  technical: {
    accent: '#00C2FF',
    ring: 'rgba(0, 194, 255, 0.45)',
    glow: 'from-[#00C2FF]/18 via-transparent to-transparent',
  },
  design: {
    accent: '#FF6FA0',
    ring: 'rgba(255, 111, 160, 0.45)',
    glow: 'from-[#FF6FA0]/18 via-transparent to-transparent',
  },
  data: {
    accent: '#2CE0B8',
    ring: 'rgba(44, 224, 184, 0.48)',
    glow: 'from-[#2CE0B8]/18 via-transparent to-transparent',
  },
  business: {
    accent: '#F6C85F',
    ring: 'rgba(246, 200, 95, 0.45)',
    glow: 'from-[#F6C85F]/16 via-transparent to-transparent',
  },
  soft: {
    accent: '#8B9EFF',
    ring: 'rgba(139, 158, 255, 0.48)',
    glow: 'from-[#8B9EFF]/18 via-transparent to-transparent',
  },
};

function CategoryIcon({ category }: { category: SkillCategoryKey }) {
  switch (category) {
    case 'technical':
      return <Code2 className="h-4 w-4" />;
    case 'design':
      return <Palette className="h-4 w-4" />;
    case 'data':
      return <BarChart3 className="h-4 w-4" />;
    case 'business':
      return <BriefcaseBusiness className="h-4 w-4" />;
    case 'soft':
      return <Users className="h-4 w-4" />;
  }
}

function getSkillIcon(id: string) {
  switch (id) {
    case 'html':
      return <Code2 className="h-5 w-5" />;
    case 'css':
      return <LayoutTemplate className="h-5 w-5" />;
    case 'javascript':
      return <Braces className="h-5 w-5" />;
    case 'php':
      return <Terminal className="h-5 w-5" />;
    case 'mysql':
      return <Database className="h-5 w-5" />;
    case 'bootstrap':
      return <Layers className="h-5 w-5" />;
    case 'laravel':
      return <Sparkles className="h-5 w-5" />;
    case 'uiux':
      return <LayoutTemplate className="h-5 w-5" />;
    case 'canva':
      return <Palette className="h-5 w-5" />;
    case 'figma':
      return <PenTool className="h-5 w-5" />;
    case 'graphic':
      return <Sparkles className="h-5 w-5" />;
    case 'creative':
      return <Lightbulb className="h-5 w-5" />;
    case 'data-analysis':
      return <BarChart3 className="h-5 w-5" />;
    case 'excel':
      return <FileSpreadsheet className="h-5 w-5" />;
    case 'orangehrm':
      return <UserCheck className="h-5 w-5" />;
    case 'digital-business':
      return <BriefcaseBusiness className="h-5 w-5" />;
    case 'digital-marketing':
      return <TrendingUp className="h-5 w-5" />;
    case 'business-strategy':
      return <Compass className="h-5 w-5" />;
    case 'project-mgmt':
      return <Target className="h-5 w-5" />;
    case 'team-collab':
      return <Users className="h-5 w-5" />;
    case 'leadership':
      return <Crown className="h-5 w-5" />;
    case 'communication':
      return <MessageCircle className="h-5 w-5" />;
    case 'problem-solving':
      return <Lightbulb className="h-5 w-5" />;
    case 'time-mgmt':
      return <Clock className="h-5 w-5" />;
    case 'teamwork':
      return <HeartHandshake className="h-5 w-5" />;
    default:
      return <Sparkles className="h-5 w-5" />;
  }
}

/**
 * Cute, domain-specific idle micro-animation tailored to each skill category & role.
 */
function CuteSkillSpark({
  category,
  skillId,
  color,
  prefersReduced,
}: {
  category: SkillCategoryKey;
  skillId: string;
  color: string;
  prefersReduced: boolean;
}) {
  if (prefersReduced) return null;

  if (skillId === 'excel' || skillId === 'data-analysis') {
    // Cute dancing mini bar chart
    return (
      <div aria-hidden="true" className="mt-3 flex h-4 items-end justify-center gap-1 opacity-80">
        {[0.4, 0.9, 0.6, 1, 0.7].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.3, h, 0.45, h * 0.85, 0.3] }}
            transition={{ duration: 1.5 + i * 0.12, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: color, transformOrigin: 'bottom' }}
            className="h-3.5 w-1.5 rounded-full"
          />
        ))}
      </div>
    );
  }

  if (skillId === 'orangehrm') {
    // Cheerful pulsing team nodes
    return (
      <div aria-hidden="true" className="mt-3 flex h-4 items-center justify-center gap-1.5 opacity-85">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ scale: [0.75, 1.3, 0.75], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: color }}
            className="h-2 w-2 rounded-full"
          />
        ))}
      </div>
    );
  }

  if (category === 'technical') {
    // Cute blinking terminal/code dots
    return (
      <div aria-hidden="true" className="mt-3 flex h-4 items-center justify-center gap-1 opacity-75">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -3.5, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.4, delay: i * 0.18, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: color }}
            className="h-1.5 w-1.5 rounded-full"
          />
        ))}
      </div>
    );
  }

  if (category === 'design') {
    // Floating paint droplets swaying softly
    return (
      <div aria-hidden="true" className="mt-3 flex h-4 items-center justify-center gap-1.5 opacity-85">
        {['#FF6FA0', '#00C2FF', '#F6C85F'].map((c, i) => (
          <motion.span
            key={c}
            animate={{ y: [0, -4, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 1.9, delay: i * 0.28, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: c }}
            className="h-2 w-2 rounded-[3px]"
          />
        ))}
      </div>
    );
  }

  if (category === 'business') {
    // Sliding mini arrow/progress shimmer
    return (
      <div aria-hidden="true" className="mt-3 flex h-4 items-center justify-center">
        <div className="relative h-1 w-10 overflow-hidden rounded-full bg-white/10">
          <motion.span
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: color }}
            className="absolute inset-y-0 w-1/2 rounded-full"
          />
        </div>
      </div>
    );
  }

  // Soft skills: gentle heartbeat ring
  return (
    <div aria-hidden="true" className="mt-3 flex h-4 items-center justify-center">
      <motion.span
        animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ backgroundColor: color }}
        className="h-2 w-2 rounded-full"
      />
    </div>
  );
}

export function SkillsSection() {
  const { skills: baseSkills, openEditor, isEditorUnlocked } = usePortfolio();
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'all' | SkillCategoryKey>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [customLevels, setCustomLevels] = useState<Record<string, number | null>>({});

  useEffect(() => {
    if (!isEditorUnlocked && isEditing) {
      setIsEditing(false);
    }
  }, [isEditorUnlocked, isEditing]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SKILL_LEVELS_KEY);
      if (saved) {
        setCustomLevels(JSON.parse(saved));
      }
    } catch {
      // Ignore invalid local storage state
    }
  }, []);

  const skills: SkillItem[] = useMemo(
    () =>
      baseSkills.map((skill) => ({
        ...skill,
        level:
          skill.id in customLevels ? customLevels[skill.id] : skill.level,
      })),
    [baseSkills, customLevels]
  );

  const visibleCategories = useMemo(
    () =>
      activeFilter === 'all'
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((cat) => cat.key === activeFilter),
    [activeFilter]
  );

  const persistLevels = (next: Record<string, number | null>) => {
    setCustomLevels(next);
    try {
      localStorage.setItem(SKILL_LEVELS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleLevelChange = (id: string, value: number) => {
    persistLevels({ ...customLevels, [id]: value });
  };

  const handleClearLevels = () => {
    persistLevels({});
  };

  const hasCustomLevels = Object.values(customLevels).some(
    (v) => typeof v === 'number'
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-x-clip border-t border-white/6 bg-[#101727]/35 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Heading row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <AnimatedSectionHeading
              id="skills-heading"
              kicker="Capabilities"
              title="My Skills & Expertise."
              accentWord="Expertise"
            />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A9BA]">
              Berfokus pada vibe coding &amp; desain tingkat menengah, analisis data Microsoft Excel tingkat menengah, serta operasional web OrangeHRM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openEditor('skills')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#151D30] px-4 text-xs font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
            >
              <Plus className="h-3.5 w-3.5 text-[#00C2FF]" />
              <span>Tambah Skill</span>
            </button>

            {hasCustomLevels && isEditing && (
              <button
                type="button"
                onClick={handleClearLevels}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 px-4 text-xs font-medium text-[#A1A9BA] transition-colors hover:border-white/25 hover:text-[#F5F7FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (!isEditorUnlocked) {
                  openEditor('skills');
                  return;
                }
                setIsEditing((prev) => !prev);
              }}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition-all duration-200 ${
                isEditing
                  ? 'border-[#00C2FF]/60 bg-[#00C2FF]/15 text-[#00C2FF]'
                  : 'border-white/12 bg-[#151D30] text-[#F5F7FF] hover:border-[#4263FF]/50'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Selesai Edit</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Atur Level Sendiri</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter kategori skill"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-all duration-200 ${
              activeFilter === 'all'
                ? 'bg-[#4263FF] text-[#F5F7FF] shadow-[0_0_20px_rgba(66,99,255,0.28)]'
                : 'border border-white/10 bg-[#151D30]/60 text-[#A1A9BA] hover:border-white/20 hover:text-[#F5F7FF]'
            }`}
          >
            Semua Kategori
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const selected = activeFilter === category.key;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(category.key)}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-all duration-200 ${
                  selected
                    ? 'bg-[#4263FF] text-[#F5F7FF] shadow-[0_0_20px_rgba(66,99,255,0.28)]'
                    : 'border border-white/10 bg-[#151D30]/60 text-[#A1A9BA] hover:border-white/20 hover:text-[#F5F7FF]'
                }`}
              >
                <CategoryIcon category={category.key} />
                <span>{category.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Category grids */}
        <div className="mt-12 space-y-14">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const items = skills.filter((s) => s.category === category.key);
              const palette = CATEGORY_COLORS[category.key];

              return (
                <motion.div
                  key={category.key}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-6 flex flex-col justify-between gap-2 border-b border-white/8 pb-4 sm:flex-row sm:items-end">
                    <div className="flex items-center gap-3">
                      <span
                        style={{ color: palette.accent, borderColor: palette.ring }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border bg-[#080B14]/80"
                      >
                        <CategoryIcon category={category.key} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#F5F7FF]">
                          {category.label}
                        </h3>
                        <p className="text-xs text-[#A1A9BA]">{category.summary}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#A1A9BA]">
                      {items.length} skills
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((skill, idx) => {
                      const hasLevel = typeof skill.level === 'number';
                      const radius = 25;
                      const circumference = 2 * Math.PI * radius;
                      const strokeDashoffset = hasLevel
                        ? circumference - ((skill.level ?? 0) / 100) * circumference
                        : circumference * 0.65;

                      return (
                        <motion.button
                          key={skill.id}
                          type="button"
                          onClick={() => playSoftSwingTick(idx)}
                          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.12 }}
                          whileHover={
                            prefersReduced
                              ? undefined
                              : {
                                  y: -7,
                                  rotate: idx % 2 === 0 ? -1.4 : 1.4,
                                  scale: 1.02,
                                  transition: { type: 'spring', stiffness: 420, damping: 18 },
                                }
                          }
                          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                          transition={{
                            duration: 0.42,
                            delay: (idx % 4) * 0.04,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-white/8 bg-[#151D30]/80 p-6 text-center backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-[#151D30]"
                        >
                          {/* Subtle colored top sheen on hover */}
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${palette.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                          />

                          {/* Cute bouncy circular SVG ring + skill icon */}
                          <motion.div
                            animate={
                              prefersReduced
                                ? undefined
                                : { y: [0, -3, 0] }
                            }
                            transition={{
                              duration: 3 + (idx % 4) * 0.45,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="relative z-10 flex h-16 w-16 items-center justify-center"
                          >
                            <svg
                              viewBox="0 0 60 60"
                              className="h-full w-full -rotate-90"
                              aria-hidden="true"
                            >
                              <circle
                                cx="30"
                                cy="30"
                                r={radius}
                                fill="none"
                                stroke="rgba(255,255,255,0.08)"
                                strokeWidth="3.2"
                              />
                              <circle
                                cx="30"
                                cy="30"
                                r={radius}
                                fill="none"
                                stroke={palette.accent}
                                strokeOpacity={hasLevel ? 0.95 : 0.6}
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                className="transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                              />
                            </svg>
                            <span
                              style={{ color: palette.accent }}
                              className="absolute transition-transform duration-300 group-hover:scale-115 group-hover:rotate-6"
                            >
                              {hasLevel ? (
                                <span className="font-mono text-xs font-bold tabular-nums">
                                  {skill.level}%
                                </span>
                              ) : (
                                getSkillIcon(skill.id)
                              )}
                            </span>
                          </motion.div>

                          <h4 className="font-display relative z-10 mt-4 text-[15px] font-semibold text-[#F5F7FF]">
                            {skill.name}
                          </h4>

                          <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[#A1A9BA]">
                            {skill.description}
                          </p>

                          {/* Unique cute micro-animation per skill/category */}
                          <div className="relative z-10">
                            <CuteSkillSpark
                              category={category.key}
                              skillId={skill.id}
                              color={palette.accent}
                              prefersReduced={Boolean(prefersReduced)}
                            />
                          </div>

                          {isEditing && (
                            <label
                              onClick={(e) => e.stopPropagation()}
                              className="relative z-10 mt-4 flex w-full flex-col items-center gap-1.5 border-t border-white/8 pt-3 text-[11px] text-[#A1A9BA]"
                            >
                              <div className="flex w-full items-center justify-between">
                                <span>Level Anda</span>
                                <span
                                  style={{ color: palette.accent }}
                                  className="font-mono tabular-nums"
                                >
                                  {skill.level ?? 0}%
                                </span>
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={100}
                                step={5}
                                value={skill.level ?? 0}
                                onChange={(e) =>
                                  handleLevelChange(
                                    skill.id,
                                    Number(e.target.value)
                                  )
                                }
                                aria-label={`Level kemampuan ${skill.name}`}
                                className="w-full accent-[#4263FF]"
                              />
                            </label>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
