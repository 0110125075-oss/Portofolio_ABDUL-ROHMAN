import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileText,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  CONTACT_INFO,
  EDUCATION,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

const CV_PORTRAIT_PATH = '/assets/cv_portrait.jpg';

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

const EN_CERTIFICATE_TITLE_MAP: Record<string, { title: string; note: string }> = {
  'cert-mtq-juara1': {
    title: '1st Place Winner — Musabaqah Tilawatil Qur’an (MTQ)',
    note: 'Festival Champion · Muslim Scholar Festival 2026',
  },
  'cert-bizcourse-po': {
    title: 'Bizcourse: “Perfume Era: Spill the Problems, Spray the Solutions!”',
    note: 'Project Officer · Certificate of Appreciation',
  },
  'cert-peraq-batch1': {
    title: 'PERAQ: Pegang Erat Qur’anmu Batch 1',
    note: 'Volunteer & Organizing Committee Chair',
  },
  'cert-bem-mengabdi': {
    title: 'BEM Mengabdi 2026–2027',
    note: 'Community Service Contribution Certificate',
  },
  'cert-biztrip': {
    title: 'BizTrip: Exploring Snack Industry',
    note: 'Organizing Committee · Industrial Visit (PT Indofood)',
  },
  'cert-sekolah-mentor': {
    title: 'Student Mentor Academy (Sekolah Mentor)',
    note: 'Leadership & Mentoring Participation Award',
  },
  'cert-webinar-excel': {
    title: 'Microsoft Excel Webinar: “Fast Track Paham Excel”',
    note: 'Covered Functions, PivotTable, and PowerQuery',
  },
};

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { profile, skills, experiences, projects } = usePortfolio();
  const [lang, setLang] = useState<'en' | 'id'>('en');
  const [template, setTemplate] = useState<'modern' | 'ats'>('modern');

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

  const emailItem = CONTACT_INFO.find((c) => c.id === 'email');
  const waItem = CONTACT_INFO.find((c) => c.id === 'whatsapp');
  const liItem = CONTACT_INFO.find((c) => c.id === 'linkedin');
  const ghItem = CONTACT_INFO.find((c) => c.id === 'github');
  const igItem = CONTACT_INFO.find((c) => c.id === 'instagram');

  const isEn = lang === 'en';
  const isModern = template === 'modern';

  const summaryText = isEn
    ? `Information Systems undergraduate at STT Terpadu Nurul Fikri (Jakarta, Indonesia) combining intermediate web development (vibe coding), UI/UX & visual design, and intermediate data analysis using Microsoft Excel (Functions, PivotTable, PowerQuery) alongside OrangeHRM web administration. Experienced in event leadership, public speaking (MC), and cross-functional team coordination across campus and community organizations.`
    : `Mahasiswa S1 Sistem Informasi di STT Terpadu Nurul Fikri (Jakarta, Indonesia) dengan fokus pada vibe coding & pengembangan web tingkat menengah, desain UI/UX & kreatif tingkat menengah, analisis data Microsoft Excel tingkat menengah (Function, PivotTable, PowerQuery), serta pengoperasian web OrangeHRM. Berpengalaman memimpin organisasi, proyek acara, dan public speaking (MC) di lingkungan kampus maupun luar kampus.`;

  const labels = {
    summary: isEn ? 'Professional Summary' : 'Ringkasan Profil',
    education: isEn ? 'Education' : 'Pendidikan',
    experience: isEn ? 'Leadership & Experience' : 'Pengalaman & Kepemimpinan',
    projects: isEn ? 'Selected Projects' : 'Proyek Terpilih',
    skills: isEn ? 'Core Skills' : 'Keahlian',
    certificates: isEn ? 'Certifications & Awards' : 'Sertifikasi & Penghargaan',
    languages: isEn ? 'Languages' : 'Bahasa',
    subtitle: isEn
      ? 'Information Systems Student · Web, Data & Creative'
      : 'Mahasiswa S1 Sistem Informasi · Web, Data & Kreatif',
    location: isEn ? 'Pluit, North Jakarta, Indonesia' : 'Pluit, Jakarta Utara, Indonesia',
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

  const handlePrint = () => {
    window.print();
  };

  const iconColor = isModern ? 'text-[#1D4ED8]' : 'text-[#334155]';
  const accentTextColor = isModern ? 'text-[#1D4ED8]' : 'text-[#334155]';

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
            className="cv-no-print sticky top-0 z-20 mb-4 flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/14 bg-[#0B101D]/92 px-4 py-3 shadow-2xl backdrop-blur-xl"
          >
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
                  {labels.subtitle}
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
                  {emailItem && (
                    <a
                      href={emailItem.href}
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Mail className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>{emailItem.value}</span>
                    </a>
                  )}
                  {waItem && (
                    <a
                      href={waItem.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8]"
                    >
                      <Phone className={`h-3 w-3 shrink-0 ${iconColor}`} />
                      <span>+62 {waItem.value.replace(/^0/, '')}</span>
                    </a>
                  )}
                  {liItem && (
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
                  {ghItem && (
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
                  {igItem && (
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
                      src={CV_PORTRAIT_PATH}
                      alt={`Foto CV ${profile.name}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </header>

            {/* Professional Summary */}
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
                {EDUCATION.map((edu) => {
                  const en = isEn ? EN_EDUCATION_MAP[edu.id] : undefined;
                  return (
                    <div key={edu.id} className="cv-item">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[12.5px] font-bold text-[#0F172A]">
                          {edu.institution}
                        </h3>
                        <span className="font-mono text-[10.5px] font-medium text-[#475569]">
                          {en?.period ?? edu.period}
                        </span>
                      </div>
                      {(en?.program ?? edu.program) && (
                        <p className={`text-[11.5px] font-semibold ${accentTextColor}`}>
                          {en?.program ?? edu.program}
                        </p>
                      )}
                      <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                        {en?.description ?? edu.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Core Skills */}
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
                      <span>
                        {items
                          .map((s) =>
                            s.id === 'excel'
                              ? isEn
                                ? 'Microsoft Excel (Intermediate: Functions, PivotTable, PowerQuery)'
                                : 'Microsoft Excel (Tingkat Menengah: Function, PivotTable, PowerQuery)'
                              : s.id === 'orangehrm'
                              ? isEn
                                ? 'OrangeHRM (Web HR Administration)'
                                : 'OrangeHRM (Pengoperasian Web HR)'
                              : s.name
                          )
                          .join(', ')}
                      </span>
                    </p>
                  );
                })}
              </div>
            </section>

            {/* Leadership & Experience */}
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
                  const en = isEn ? EN_EXPERIENCE_MAP[exp.id] : undefined;
                  const periodLabel = isEn
                    ? exp.period
                        .replace(/Tahun/gi, 'Year')
                        .replace(/3 Year/i, '3 Years')
                    : exp.period;
                  return (
                    <div key={exp.id} className="cv-item">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[12px] text-[#0F172A]">
                          <span className="font-bold">{en?.role ?? exp.role}</span>
                          <span className="mx-1.5 text-[#94A3B8]">·</span>
                          <span className={`font-medium ${accentTextColor}`}>
                            {en?.organization ?? exp.organization}
                          </span>
                        </p>
                        <span className="font-mono text-[10.5px] text-[#475569]">
                          {periodLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                        {en?.description ?? exp.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Selected Projects */}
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
                {projects.map((proj) => (
                  <div key={proj.id} className="cv-item">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[12px] text-[#0F172A]">
                        <span className="font-bold">{proj.title}</span>
                        <span className="mx-1.5 text-[#94A3B8]">·</span>
                        <span className="text-[11px] text-[#475569]">
                          {proj.technologies.join(', ')}
                        </span>
                      </p>
                      <span className="font-mono text-[10.5px] text-[#475569]">
                        {proj.year === 'Editable' ? '2026' : proj.year}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-[1.5] text-[#334155]">
                      {proj.shortDescription}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications & Awards */}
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
                {CERTIFICATES.map((cert) => {
                  const en = isEn ? EN_CERTIFICATE_TITLE_MAP[cert.id] : undefined;
                  return (
                    <li
                      key={cert.id}
                      className="cv-item text-[10.8px] leading-[1.45] text-[#1E293B]"
                    >
                      <p className="font-bold text-[#0F172A]">
                        {en?.title ?? cert.title}
                      </p>
                      <p className="text-[#475569]">
                        {cert.issuer} · {cert.date}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>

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
