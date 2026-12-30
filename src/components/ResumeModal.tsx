import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  FileText,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  Printer,
  RefreshCw,
  X,
} from 'lucide-react';
import {
  CERTIFICATES as DEFAULT_CERTIFICATES,
  EDUCATION as DEFAULT_EDUCATION,
  EXPERIENCES as DEFAULT_EXPERIENCES,
  INITIAL_SKILLS as DEFAULT_SKILLS,
  PROFILE as DEFAULT_PROFILE_DATA,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

const DEFAULT_EDU_BY_ID = new Map(DEFAULT_EDUCATION.map((item) => [item.id, item]));
const DEFAULT_EXP_BY_ID = new Map(DEFAULT_EXPERIENCES.map((item) => [item.id, item]));
const DEFAULT_CERT_BY_ID = new Map(DEFAULT_CERTIFICATES.map((item) => [item.id, item]));
const DEFAULT_SKILL_BY_ID = new Map(DEFAULT_SKILLS.map((item) => [item.id, item]));

const EN_EDUCATION_MAP: Record<
  string,
  { period: string; program?: string; description: string }
> = {
  'stt-nf': {
    period: 'Present',
    program: 'Bachelor of Information Systems (S1)',
    description:
      'Focusing on information systems integration, web application development, relational databases, UI/UX design, data analysis, and digital solutions for business needs.',
  },
  'sma-alhunafa': {
    period: 'Senior High School',
    description:
      'Developed leadership and discipline as Head of Security (OSIS), balancing academic excellence with structured boarding-school character development.',
  },
  'smp-alhunafa': {
    period: 'Junior High School',
    description:
      'Built strong independence, teamwork habits, and foundational self-development in a collaborative boarding-school environment.',
  },
  'sdn-rambatan': {
    period: 'Elementary School',
    description:
      'Established core academic curiosity, consistency, and personal responsibility.',
  },
};

const EN_EXPERIENCE_MAP: Record<
  string,
  { role?: string; organization?: string; description: string }
> = {
  'mc-event': {
    role: 'Master of Ceremonies (MC)',
    organization: 'Campus & External Events',
    description:
      'Hosted academic and public events with structured, engaging communication while maintaining strong audience energy and schedule flow.',
  },
  'ketua-peraq': {
    role: 'Organization President',
    organization: 'PERAQ (Pegang Erat Quran Mu)',
    description:
      'Led executive board operations, defined program strategy, and coordinated cross-team collaboration for community Quranic mentoring.',
  },
  'po-bizcourse': {
    role: 'Project Officer',
    organization: 'BizCourse 1 & 2',
    description:
      'Spearheaded end-to-end event planning, concept development, cross-division coordination, and execution across both BizCourse editions.',
  },
  'duta-quran': {
    role: 'Brand Ambassador',
    organization: 'DutaQuran Indonesia',
    description:
      'Represented organizational initiatives, amplified outreach campaigns, and supported public communication across community programs.',
  },
  'osis-security': {
    role: 'Head of Security Division',
    organization: 'Student Council (OSIS)',
    description:
      'Directed discipline and coordination across student body operations for three years, strengthening accountability and leadership.',
  },
  bizclub: {
    role: 'Event Staff',
    organization: 'UKM BIZCLUB (STT-NF)',
    description:
      'Supported preparation, logistics, and on-site execution of campus entrepreneurship and business club events.',
  },
  lppm: {
    role: 'Community Volunteer',
    organization: 'Campus LPPM',
    description:
      'Contributed to university-led social service and community outreach programs.',
  },
  cianjur: {
    role: 'Humanitarian Volunteer',
    organization: 'Cianjur Social Relief Program',
    description:
      'Participated in field volunteering and direct community support activities.',
  },
  'tpa-bekasi': {
    role: 'Religious Education Teacher (TPA)',
    organization: 'Bekasi',
    description:
      'Taught and mentored youth learners in structured religious study sessions.',
  },
};

const EN_CERTIFICATE_TITLE_MAP: Record<string, { title: string }> = {
  'cert-mtq-juara1': {
    title: '1st Place Winner — Musabaqah Tilawatil Qur’an (MTQ)',
  },
  'cert-bizcourse-po': {
    title: 'Bizcourse: “Perfume Era: Spill the Problems, Spray the Solutions!”',
  },
  'cert-peraq-batch1': {
    title: 'PERAQ: Pegang Erat Qur’anmu Batch 1',
  },
  'cert-bem-mengabdi': {
    title: 'BEM Mengabdi 2026–2027',
  },
  'cert-biztrip': {
    title: 'BizTrip: Exploring Snack Industry',
  },
  'cert-sekolah-mentor': {
    title: 'Student Mentor Academy (Sekolah Mentor)',
  },
  'cert-webinar-excel': {
    title: 'Microsoft Excel Webinar: “Fast Track Paham Excel”',
  },
};

function isSafeExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

function formatSyncTime(iso: string | null, isEn: boolean): string {
  if (!iso) return isEn ? 'Synced live' : 'Tersinkron otomatis';
  try {
    const dt = new Date(iso);
    const time = dt.toLocaleTimeString(isEn ? 'en-GB' : 'id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    return isEn ? `Auto-synced · ${time}` : `Auto-sync · ${time}`;
  } catch {
    return isEn ? 'Synced live' : 'Tersinkron otomatis';
  }
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const {
    profile,
    skills,
    experiences,
    projects,
    education,
    certificates,
    contacts,
    lastUpdatedAt,
    openEditor,
  } = usePortfolio();

  const [lang, setLang] = useState<'en' | 'id'>('en');
  const [template, setTemplate] = useState<'modern' | 'ats'>('modern');
  const [photoSource, setPhotoSource] = useState<'cv' | 'profile'>('cv');

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const isEn = lang === 'en';
  const isModern = template === 'modern';

  const emailItem = contacts.find((c) => c.id === 'email');
  const waItem = contacts.find((c) => c.id === 'whatsapp');
  const liItem = contacts.find((c) => c.id === 'linkedin');
  const ghItem = contacts.find((c) => c.id === 'github');
  const igItem = contacts.find((c) => c.id === 'instagram');

  const displayLocation = useMemo(() => {
    const cleaned = profile.location.replace(/^Based in\s+/i, '').trim();
    if (cleaned) return cleaned;
    return isEn ? 'Jakarta, Indonesia' : 'Jakarta, Indonesia';
  }, [profile.location, isEn]);

  const displaySubtitle = useMemo(() => {
    const isDefaultRole = profile.roleLine === DEFAULT_PROFILE_DATA.roleLine;
    const isDefaultFocus = profile.focusLine === DEFAULT_PROFILE_DATA.focusLine;

    const rolePart =
      !isEn && isDefaultRole
        ? 'Mahasiswa S1 Sistem Informasi'
        : profile.roleLine || (isEn ? 'Information Systems Student' : 'Mahasiswa S1 Sistem Informasi');

    const focusPart =
      isDefaultFocus
        ? isEn
          ? 'Web, Data & Creative'
          : 'Web, Data & Kreatif'
        : profile.focusLine;

    return [rolePart, focusPart].filter(Boolean).join(' · ');
  }, [profile.roleLine, profile.focusLine, isEn]);

  // Dynamically synthesized summary that updates automatically whenever profile, skills,
  // education, experiences, projects, or certificates change in the portfolio.
  const summaryText = useMemo(() => {
    const primaryEdu = education[0];
    const eduInstitution = primaryEdu?.institution || 'STT Terpadu Nurul Fikri';
    const isDefaultEdu =
      primaryEdu &&
      DEFAULT_EDU_BY_ID.get(primaryEdu.id)?.program === primaryEdu.program;
    const eduProgram = primaryEdu?.program
      ? isEn && isDefaultEdu
        ? EN_EDUCATION_MAP[primaryEdu.id]?.program ?? primaryEdu.program
        : primaryEdu.program
      : '';

    const customRoleChanged = profile.roleLine !== DEFAULT_PROFILE_DATA.roleLine;
    const techSkills = skills.filter((s) => s.category === 'technical').map((s) => s.name);
    const designSkills = skills.filter((s) => s.category === 'design').map((s) => s.name);
    const dataSkills = skills.filter((s) => s.category === 'data').map((s) => s.name);

    const skillSnippets: string[] = [];
    if (techSkills.length > 0) {
      const sample = techSkills.slice(-2).reverse();
      const firstFew = techSkills.slice(0, 3);
      const list = Array.from(new Set([...firstFew, ...sample])).slice(0, 4).join(', ');
      skillSnippets.push(
        isEn
          ? `web development & vibe coding (${list})`
          : `vibe coding & pengembangan web (${list})`
      );
    }
    if (designSkills.length > 0) {
      const list = designSkills.slice(0, 3).join(', ');
      skillSnippets.push(isEn ? `design (${list})` : `desain (${list})`);
    }
    if (dataSkills.length > 0) {
      const list = dataSkills.slice(0, 4).join(', ');
      skillSnippets.push(
        isEn ? `data analysis & HR tools (${list})` : `analisis data & HR tools (${list})`
      );
    }

    const topRoles = experiences
      .slice(0, 3)
      .map((exp) => {
        const def = DEFAULT_EXP_BY_ID.get(exp.id);
        const untouched = def && exp.role === def.role;
        return isEn && untouched
          ? EN_EXPERIENCE_MAP[exp.id]?.role ?? exp.role
          : exp.role;
      })
      .filter(Boolean);

    const roleHeadline = customRoleChanged
      ? profile.roleLine
      : eduProgram
      ? `${eduProgram}${isEn ? ' student at ' : ' di '}${eduInstitution}`
      : isEn
      ? `Information Systems student at ${eduInstitution}`
      : `Mahasiswa S1 Sistem Informasi di ${eduInstitution}`;

    if (isEn) {
      const skillsClause =
        skillSnippets.length > 0
          ? ` specializing in ${skillSnippets.join(', ')}`
          : '';
      const expClause =
        topRoles.length > 0
          ? ` Proven track record across ${experiences.length} experience role${
              experiences.length === 1 ? '' : 's'
            } including ${topRoles.join(', ')}.`
          : '';
      const outputClause =
        projects.length > 0 || certificates.length > 0
          ? ` Delivered ${projects.length} portfolio project${
              projects.length === 1 ? '' : 's'
            } and earned ${certificates.length} certification${
              certificates.length === 1 ? '' : 's'
            } / award${certificates.length === 1 ? '' : 's'}.`
          : '';
      return `${roleHeadline} (${displayLocation})${skillsClause}.${expClause}${outputClause}`.trim();
    }

    const skillsClause =
      skillSnippets.length > 0
        ? ` dengan fokus pada ${skillSnippets.join(', ')}`
        : '';
    const expClause =
      topRoles.length > 0
        ? ` Berpengalaman pada ${experiences.length} peran organisasi & kegiatan termasuk ${topRoles.join(', ')}.`
        : '';
    const outputClause =
      projects.length > 0 || certificates.length > 0
        ? ` Telah mendokumentasikan ${projects.length} proyek dan meraih ${certificates.length} sertifikat/penghargaan.`
        : '';
    return `${roleHeadline} (${displayLocation})${skillsClause}.${expClause}${outputClause}`.trim();
  }, [profile.roleLine, displayLocation, education, skills, experiences, projects, certificates, isEn]);

  const labels = {
    summary: isEn ? 'Professional Summary' : 'Ringkasan Profil',
    education: isEn ? 'Education' : 'Pendidikan',
    experience: isEn ? 'Leadership & Experience' : 'Pengalaman & Kepemimpinan',
    projects: isEn ? 'Selected Projects' : 'Proyek Terpilih',
    skills: isEn ? 'Core Skills' : 'Keahlian',
    certificates: isEn ? 'Certifications & Awards' : 'Sertifikasi & Penghargaan',
    languages: isEn ? 'Languages' : 'Bahasa',
    location: displayLocation,
  };

  const categoryDisplayName = (key: string, defaultLabel: string) => {
    if (!isEn) return defaultLabel;
    switch (key) {
      case 'technical':
        return 'Vibe Coding & Web';
      case 'design':
        return 'Design & Creative';
      case 'data':
        return 'Data Analysis & HR Tools';
      case 'business':
        return 'Business & Management';
      case 'soft':
        return 'Soft Skills';
      default:
        return defaultLabel;
    }
  };

  const formatSkillForCv = (skill: (typeof skills)[number]): string => {
    const def = DEFAULT_SKILL_BY_ID.get(skill.id);
    const descUntouched = def && skill.description === def.description;
    const levelSuffix =
      typeof skill.level === 'number' ? ` [${skill.level}%]` : '';

    if (skill.id === 'excel' && descUntouched) {
      return isEn
        ? `Microsoft Excel (Intermediate: Functions, PivotTable, PowerQuery)${levelSuffix}`
        : `Microsoft Excel (Tingkat Menengah: Function, PivotTable, PowerQuery)${levelSuffix}`;
    }
    if (skill.id === 'orangehrm' && descUntouched) {
      return isEn
        ? `OrangeHRM (Web HR Administration)${levelSuffix}`
        : `OrangeHRM (Pengoperasian Web HR)${levelSuffix}`;
    }

    // For newly added or customized skills, show level and optional concise description if user wrote one.
    if (!def && skill.description && skill.description !== 'Keahlian dalam pengembangan dan kolaborasi.') {
      return `${skill.name}${levelSuffix} (${skill.description.replace(/\.$/, '')})`;
    }

    return `${skill.name}${levelSuffix}`;
  };

  const activeCvPhoto =
    photoSource === 'profile' ? profile.defaultPortrait : profile.cvPortrait;

  const iconColor = isModern ? 'text-[#1D4ED8]' : 'text-[#334155]';
  const accentTextColor = isModern ? 'text-[#1D4ED8]' : 'text-[#334155]';

  const handlePrint = () => {
    window.print();
  };

  const handleJumpToEditor = () => {
    onClose();
    openEditor('skills');
  };

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="cv-modal-backdrop fixed inset-0 z-[80] flex flex-col items-center overflow-y-auto bg-[#04060B]/88 px-3 py-4 backdrop-blur-md sm:px-6 sm:py-6"
        >
          {/* Floating modal control bar (hidden on print) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="cv-no-print sticky top-0 z-20 mb-4 w-full max-w-[820px] rounded-2xl border border-white/14 bg-[#0B101D]/94 px-4 py-3 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#4263FF]/20 text-[#00C2FF]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#F5F7FF]">
                    Curriculum Vitae
                  </p>
                  <p className="text-[11px] text-[#A1A9BA]">
                    {isEn ? 'International Standard · A4' : 'Standar Profesional · A4'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Language Switch */}
                <div
                  role="group"
                  aria-label="Pilih bahasa CV"
                  className="inline-flex items-center rounded-full border border-white/12 bg-[#151D30] p-0.5 text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                      lang === 'en'
                        ? 'bg-[#4263FF] text-[#F5F7FF]'
                        : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                    }`}
                  >
                    <Globe className="h-3 w-3" />
                    <span>EN</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    className={`rounded-full px-2.5 py-1 transition-colors ${
                      lang === 'id'
                        ? 'bg-[#4263FF] text-[#F5F7FF]'
                        : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                    }`}
                  >
                    ID
                  </button>
                </div>

                {/* Template Switch */}
                <div
                  role="group"
                  aria-label="Pilih format CV"
                  className="inline-flex items-center rounded-full border border-white/12 bg-[#151D30] p-0.5 text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    onClick={() => setTemplate('modern')}
                    className={`rounded-full px-2.5 py-1 whitespace-nowrap transition-colors ${
                      template === 'modern'
                        ? 'bg-[#00C2FF] text-[#080B14]'
                        : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                    }`}
                  >
                    Modern (Foto)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTemplate('ats')}
                    className={`rounded-full px-2.5 py-1 whitespace-nowrap transition-colors ${
                      template === 'ats'
                        ? 'bg-[#00C2FF] text-[#080B14]'
                        : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                    }`}
                  >
                    ATS Classic
                  </button>
                </div>

                {/* Photo Source Toggle (when Modern template is active) */}
                {isModern && (
                  <div
                    role="group"
                    aria-label="Pilih sumber foto CV"
                    className="inline-flex items-center rounded-full border border-white/12 bg-[#151D30] p-0.5 text-[11px] font-semibold"
                  >
                    <button
                      type="button"
                      onClick={() => setPhotoSource('cv')}
                      className={`rounded-full px-2.5 py-1 whitespace-nowrap transition-colors ${
                        photoSource === 'cv'
                          ? 'bg-white/18 text-[#F5F7FF]'
                          : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                      }`}
                    >
                      Foto CV
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoSource('profile')}
                      className={`rounded-full px-2.5 py-1 whitespace-nowrap transition-colors ${
                        photoSource === 'profile'
                          ? 'bg-white/18 text-[#F5F7FF]'
                          : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
                      }`}
                    >
                      Foto Profil
                    </button>
                  </div>
                )}

                {/* Print / Save PDF */}
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#4263FF] px-4 text-xs font-semibold text-[#F5F7FF] shadow-[0_6px_20px_rgba(66,99,255,0.35)] transition-colors hover:bg-[#5271FF]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup tampilan CV"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#151D30] text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#F5F7FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live portfolio auto-sync bar */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5 text-[11px] text-[#A1A9BA]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#00C2FF]">
                  <RefreshCw className="h-3 w-3" />
                  <span>{formatSyncTime(lastUpdatedAt, isEn)}</span>
                </span>
                <span className="text-white/20">·</span>
                <span className="font-mono tabular-nums">
                  {skills.length} Skills · {experiences.length} Exp · {projects.length} {isEn ? 'Projects' : 'Proyek'} · {education.length} {isEn ? 'Edu' : 'Pend'} · {certificates.length} {isEn ? 'Certs' : 'Sert'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleJumpToEditor}
                className="inline-flex items-center gap-1.5 font-semibold text-[#DCE4FF] transition-colors hover:text-[#00C2FF]"
              >
                <Lock className="h-3 w-3 text-[#00C2FF]" />
                <span>{isEn ? 'Manage CV' : 'Kelola CV'}</span>
              </button>
            </div>
          </div>

          {/* Crisp Printable A4 CV Paper Sheet */}
          <motion.article
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="cv-print-sheet w-full max-w-[794px] rounded-2xl bg-white p-7 text-[#0F172A] shadow-[0_32px_100px_rgba(0,0,0,0.65)] sm:p-11"
          >
            {/* Header */}
            <header
              className={`flex flex-col gap-5 pb-6 ${
                isModern
                  ? 'border-b-2 border-[#1E3A8A] sm:flex-row sm:items-center sm:justify-between'
                  : 'border-b border-[#0F172A] text-center'
              }`}
            >
              <div className={isModern ? 'min-w-0 flex-1' : 'w-full'}>
                <h1
                  className={`font-display font-bold tracking-tight uppercase ${
                    isModern
                      ? 'text-3xl text-[#0F172A] sm:text-[34px]'
                      : 'text-2xl text-[#0F172A] sm:text-[30px]'
                  }`}
                >
                  {profile.name}
                </h1>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    isModern ? 'text-[#1D4ED8]' : 'text-[#334155]'
                  }`}
                >
                  {displaySubtitle}
                </p>

                {/* Contact row */}
                <div
                  className={`mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-[#334155] ${
                    isModern ? '' : 'justify-center'
                  }`}
                >
                  <span className="inline-flex items-center gap-1">
                    <MapPin className={`h-3 w-3 shrink-0 ${iconColor}`} />
                    <span>{labels.location}</span>
                  </span>
                  {emailItem?.value && (
                    <a
                      href={emailItem.href}
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Mail className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>{emailItem.value}</span>
                    </a>
                  )}
                  {waItem?.value && (
                    <a
                      href={waItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Phone className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>
                        {waItem.value.startsWith('0')
                          ? `+62 ${waItem.value.replace(/^0/, '')}`
                          : waItem.value}
                      </span>
                    </a>
                  )}
                  {liItem?.value && (
                    <a
                      href={liItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Linkedin className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>{liItem.value}</span>
                    </a>
                  )}
                  {ghItem?.value && (
                    <a
                      href={ghItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Github className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>{ghItem.value}</span>
                    </a>
                  )}
                  {igItem?.value && (
                    <a
                      href={igItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Instagram className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>{igItem.value}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Clean cropped headshot in Modern International template */}
              {isModern && (
                <div className="shrink-0">
                  <div className="h-[116px] w-[96px] overflow-hidden rounded-xl border-2 border-[#E2E8F0] bg-[#E2E8F0] shadow-sm">
                    <img
                      src={activeCvPhoto}
                      alt={`Foto CV ${profile.name}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </header>

            {/* Professional Summary (auto-generated live from portfolio data) */}
            <section className="cv-section mt-5">
              <h2
                className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                  isModern
                    ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                    : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                }`}
              >
                {labels.summary}
              </h2>
              <p className="mt-2.5 text-[12px] leading-[1.6] text-[#1E293B]">
                {summaryText}
              </p>
            </section>

            {/* Education */}
            {education.length > 0 && (
              <section className="cv-section mt-5">
                <h2
                  className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                    isModern
                      ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                      : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                  }`}
                >
                  {labels.education}
                </h2>
                <div className="mt-2.5 space-y-2.5">
                  {education.map((edu) => {
                    const def = DEFAULT_EDU_BY_ID.get(edu.id);
                    const en = isEn ? EN_EDUCATION_MAP[edu.id] : undefined;
                    const period =
                      en && def && edu.period === def.period ? en.period : edu.period;
                    const program =
                      en && def && edu.program === def.program
                        ? en.program ?? edu.program
                        : edu.program;
                    const description =
                      en && def && edu.description === def.description
                        ? en.description
                        : edu.description;

                    return (
                      <div key={edu.id} className="cv-item">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[12.5px] font-bold text-[#0F172A]">
                            {edu.institution}
                          </h3>
                          <span className="font-mono text-[10.5px] font-medium text-[#475569]">
                            {period}
                          </span>
                        </div>
                        {program && (
                          <p className={`text-[11.5px] font-semibold ${accentTextColor}`}>
                            {program}
                          </p>
                        )}
                        {description && (
                          <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                            {description}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Core Skills */}
            {skills.length > 0 && (
              <section className="cv-section mt-5">
                <h2
                  className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                    isModern
                      ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                      : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                  }`}
                >
                  {labels.skills}
                </h2>
                <div className="mt-2.5 space-y-1.5 text-[11.5px] leading-[1.5] text-[#1E293B]">
                  {SKILL_CATEGORIES.map((cat) => {
                    const items = skills.filter((s) => s.category === cat.key);
                    if (items.length === 0) return null;
                    return (
                      <p key={cat.key}>
                        <span className="font-bold text-[#0F172A]">
                          {categoryDisplayName(cat.key, cat.label)}:{' '}
                        </span>
                        <span>{items.map(formatSkillForCv).join(', ')}</span>
                      </p>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Leadership & Experience */}
            {experiences.length > 0 && (
              <section className="cv-section mt-5">
                <h2
                  className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                    isModern
                      ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                      : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                  }`}
                >
                  {labels.experience}
                </h2>
                <div className="mt-2.5 space-y-3">
                  {experiences.map((exp) => {
                    const def = DEFAULT_EXP_BY_ID.get(exp.id);
                    const en = isEn ? EN_EXPERIENCE_MAP[exp.id] : undefined;
                    const role =
                      en && def && exp.role === def.role
                        ? en.role ?? exp.role
                        : exp.role;
                    const organization =
                      en && def && exp.organization === def.organization
                        ? en.organization ?? exp.organization
                        : exp.organization;
                    const description =
                      en && def && exp.description === def.description
                        ? en.description
                        : exp.description;
                    const periodLabel = isEn
                      ? exp.period
                          .replace(/Tahun/gi, 'Year')
                          .replace(/3 Year/i, '3 Years')
                      : exp.period;

                    return (
                      <div key={exp.id} className="cv-item">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-[12px] text-[#0F172A]">
                            <span className="font-bold">{role}</span>
                            <span className="mx-1.5 text-[#94A3B8]">·</span>
                            <span className={`font-medium ${accentTextColor}`}>
                              {organization}
                            </span>
                          </p>
                          <span className="font-mono text-[10.5px] text-[#475569]">
                            {periodLabel}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                          {description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Selected Projects */}
            {projects.length > 0 && (
              <section className="cv-section mt-5">
                <h2
                  className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                    isModern
                      ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                      : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                  }`}
                >
                  {labels.projects}
                </h2>
                <div className="mt-2.5 space-y-2.5">
                  {projects.map((proj) => {
                    const hasRepo =
                      isSafeExternalUrl(proj.githubUrl) &&
                      !proj.githubUrl.includes('github.com/username/');
                    const hasDemo = isSafeExternalUrl(proj.liveDemoUrl);

                    return (
                      <div key={proj.id} className="cv-item">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-[12px] text-[#0F172A]">
                            <span className="font-bold">{proj.title}</span>
                            {proj.technologies.length > 0 && (
                              <>
                                <span className="mx-1.5 text-[#94A3B8]">·</span>
                                <span className="text-[11px] text-[#475569]">
                                  {proj.technologies.join(', ')}
                                </span>
                              </>
                            )}
                          </p>
                          <div className="flex items-center gap-2 font-mono text-[10.5px] text-[#475569]">
                            {hasRepo && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-0.5 hover:underline ${accentTextColor}`}
                              >
                                <Github className="h-2.5 w-2.5" />
                                <span>Code</span>
                              </a>
                            )}
                            {hasDemo && (
                              <a
                                href={proj.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-0.5 hover:underline ${accentTextColor}`}
                              >
                                <ExternalLink className="h-2.5 w-2.5" />
                                <span>Demo</span>
                              </a>
                            )}
                            <span>{proj.year === 'Editable' ? '2026' : proj.year}</span>
                          </div>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                          {proj.shortDescription}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Certifications & Awards */}
            {certificates.length > 0 && (
              <section className="cv-section mt-5">
                <h2
                  className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                    isModern
                      ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                      : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                  }`}
                >
                  {labels.certificates}
                </h2>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {certificates.map((cert) => {
                    const def = DEFAULT_CERT_BY_ID.get(cert.id);
                    const en = isEn ? EN_CERTIFICATE_TITLE_MAP[cert.id] : undefined;
                    const title =
                      en && def && cert.title === def.title ? en.title : cert.title;

                    return (
                      <li
                        key={cert.id}
                        className="cv-item text-[10.8px] leading-[1.45] text-[#1E293B]"
                      >
                        <p className="font-bold text-[#0F172A]">{title}</p>
                        <p className="text-[#475569]">
                          {cert.issuer} · {cert.date}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {/* Languages */}
            <section className="cv-section mt-5">
              <h2
                className={`font-display text-xs font-bold tracking-[0.14em] uppercase ${
                  isModern
                    ? 'border-b border-[#CBD5E1] pb-1 text-[#1E3A8A]'
                    : 'border-b border-[#0F172A] pb-1 text-[#0F172A]'
                }`}
              >
                {labels.languages}
              </h2>
              <p className="mt-2 text-[11.5px] text-[#1E293B]">
                {isEn
                  ? 'Indonesian (Native) · English (Intermediate / Working Proficiency)'
                  : 'Bahasa Indonesia (Asli / Fasih) · Bahasa Inggris (Menengah)'}
              </p>
            </section>
          </motion.article>

          <p className="cv-no-print mt-4 max-w-md text-center text-[11px] text-[#A1A9BA]">
            Klik <strong className="text-[#F5F7FF]">Print / PDF</strong> lalu pilih{' '}
            <strong className="text-[#F5F7FF]">Save as PDF</strong> (ukuran kertas A4) untuk mengunduh CV.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : null;
}
