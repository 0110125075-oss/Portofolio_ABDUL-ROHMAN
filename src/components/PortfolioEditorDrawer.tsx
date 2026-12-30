import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Delete,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderGit2,
  ImagePlus,
  Layers,
  Lock,
  Pencil,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  ExperienceItem,
  SKILL_CATEGORIES,
  SkillCategoryKey,
} from '../data/portfolio';
import { EditorTab, usePortfolio } from '../context/PortfolioContext';
import { playSoftSwingTick } from '../utils/cuteSounds';
import { EditorMoreTab } from './EditorMoreTab';

const EXPERIENCE_ICON_OPTIONS: { value: ExperienceItem['icon']; label: string }[] = [
  { value: 'mic', label: 'MC / Speaker' },
  { value: 'crown', label: 'Ketua / Lead' },
  { value: 'rocket', label: 'Project Officer' },
  { value: 'megaphone', label: 'Ambassador' },
  { value: 'shield', label: 'Keamanan / OSIS' },
  { value: 'calendar', label: 'Event Staff' },
  { value: 'heart', label: 'Volunteer' },
  { value: 'hands', label: 'Sosial' },
  { value: 'book', label: 'Pengajar' },
];

const DEFAULT_PROJECT_IMAGE =
  '/src/assets/images/project_portfolio_concept_1798551519946.jpg';

const TABS: { key: EditorTab; label: string; icon: typeof User }[] = [
  { key: 'profile', label: 'Profil', icon: User },
  { key: 'skills', label: 'Skills', icon: Sparkles },
  { key: 'experience', label: 'Exp', icon: Briefcase },
  { key: 'projects', label: 'Proyek', icon: FolderGit2 },
  { key: 'more', label: 'Lainnya', icon: Layers },
];

const INPUT_CLASS =
  'w-full rounded-xl border border-white/10 bg-[#080B14]/80 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none';
const LABEL_CLASS = 'mb-1.5 block text-xs font-medium text-[#DCE4FF]';

/**
 * Downscales uploaded images on a canvas so they save cleanly in localStorage.
 */
function readAndCompressImage(
  file: File,
  maxDimension: number,
  onSuccess: (dataUrl: string) => void,
  onError: (message: string) => void
) {
  if (!file.type.startsWith('image/')) {
    onError('Pilih file gambar (JPG, PNG, atau WebP).');
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    onError('Ukuran gambar maksimal 8 MB.');
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => onError('Gagal membaca file gambar.');
  reader.onload = () => {
    const rawUrl = reader.result;
    if (typeof rawUrl !== 'string') {
      onError('Gagal membaca data gambar.');
      return;
    }

    const img = new Image();
    img.onerror = () => onSuccess(rawUrl);
    img.onload = () => {
      const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
      const targetW = Math.max(1, Math.round(img.width * scale));
      const targetH = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        onSuccess(rawUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      onSuccess(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.src = rawUrl;
  };
  reader.readAsDataURL(file);
}

function ProfileTab({ onToast }: { onToast: (msg: string) => void }) {
  const { profile, updateProfile } = usePortfolio();
  const [name, setName] = useState(profile.name);
  const [initials, setInitials] = useState(profile.initials);
  const [roleLine, setRoleLine] = useState(profile.roleLine);
  const [focusLine, setFocusLine] = useState(profile.focusLine);
  const [location, setLocation] = useState(profile.location);
  const [headline, setHeadline] = useState(profile.headline);
  const [heroDescription, setHeroDescription] = useState(profile.heroDescription);
  const [about0, setAbout0] = useState(profile.aboutParagraphs[0]);
  const [about1, setAbout1] = useState(profile.aboutParagraphs[1]);
  const [about2, setAbout2] = useState(profile.aboutParagraphs[2]);
  const [portraitPreview, setPortraitPreview] = useState(profile.defaultPortrait);
  const [cvPortraitPreview, setCvPortraitPreview] = useState(profile.cvPortrait);
  const [coverPreview, setCoverPreview] = useState(profile.coverImage);
  const [imgError, setImgError] = useState<string | null>(null);

  useEffect(() => {
    setName(profile.name);
    setInitials(profile.initials);
    setRoleLine(profile.roleLine);
    setFocusLine(profile.focusLine);
    setLocation(profile.location);
    setHeadline(profile.headline);
    setHeroDescription(profile.heroDescription);
    setAbout0(profile.aboutParagraphs[0]);
    setAbout1(profile.aboutParagraphs[1]);
    setAbout2(profile.aboutParagraphs[2]);
    setPortraitPreview(profile.defaultPortrait);
    setCvPortraitPreview(profile.cvPortrait);
    setCoverPreview(profile.coverImage);
  }, [profile]);

  const handleImagePick = (
    event: ChangeEvent<HTMLInputElement>,
    kind: 'portrait' | 'cover' | 'cv'
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImgError(null);
    readAndCompressImage(
      file,
      kind === 'cover' ? 1400 : 900,
      (dataUrl) => {
        if (kind === 'portrait') {
          setPortraitPreview(dataUrl);
          updateProfile({ defaultPortrait: dataUrl });
          onToast('Foto profil diperbarui');
        } else if (kind === 'cv') {
          setCvPortraitPreview(dataUrl);
          updateProfile({ cvPortrait: dataUrl });
          onToast('Foto CV diperbarui');
        } else {
          setCoverPreview(dataUrl);
          updateProfile({ coverImage: dataUrl });
          onToast('Foto cover diperbarui');
        }
        playSoftSwingTick(2);
      },
      (msg) => setImgError(msg)
    );
    event.target.value = '';
  };

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    updateProfile({
      name: trimmedName,
      initials: initials.trim().slice(0, 3).toUpperCase() || 'AR',
      roleLine: roleLine.trim(),
      focusLine: focusLine.trim(),
      location: location.trim(),
      headline: headline.trim(),
      heroDescription: heroDescription.trim(),
      aboutParagraphs: [about0.trim(), about1.trim(), about2.trim()],
    });
    playSoftSwingTick(0);
    onToast('Profil berhasil disimpan');
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      {/* Photo upload cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-white/10 bg-[#151D30]/70 p-2.5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#080B14]">
            <img
              src={portraitPreview}
              alt="Preview profil"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <label
            htmlFor="editor-portrait-upload"
            className="mt-2 flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-full border border-white/14 bg-[#080B14]/80 px-2 text-[11px] font-medium text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60"
          >
            <ImagePlus className="h-3 w-3 shrink-0 text-[#00C2FF]" />
            <span className="truncate">Profil</span>
          </label>
          <input
            id="editor-portrait-upload"
            type="file"
            accept="image/*"
            onChange={(e) => handleImagePick(e, 'portrait')}
            className="sr-only"
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151D30]/70 p-2.5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#080B14]">
            <img
              src={cvPortraitPreview}
              alt="Preview foto CV"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <label
            htmlFor="editor-cv-upload"
            className="mt-2 flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-full border border-white/14 bg-[#080B14]/80 px-2 text-[11px] font-medium text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60"
          >
            <ImagePlus className="h-3 w-3 shrink-0 text-[#00C2FF]" />
            <span className="truncate">Foto CV</span>
          </label>
          <input
            id="editor-cv-upload"
            type="file"
            accept="image/*"
            onChange={(e) => handleImagePick(e, 'cv')}
            className="sr-only"
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151D30]/70 p-2.5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#080B14]">
            <img
              src={coverPreview}
              alt="Preview cover"
              className="h-full w-full object-cover"
            />
          </div>
          <label
            htmlFor="editor-cover-upload"
            className="mt-2 flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-full border border-white/14 bg-[#080B14]/80 px-2 text-[11px] font-medium text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60"
          >
            <ImagePlus className="h-3 w-3 shrink-0 text-[#4263FF]" />
            <span className="truncate">Cover</span>
          </label>
          <input
            id="editor-cover-upload"
            type="file"
            accept="image/*"
            onChange={(e) => handleImagePick(e, 'cover')}
            className="sr-only"
          />
        </div>
      </div>

      {imgError && (
        <p role="alert" className="text-xs text-rose-400">
          {imgError}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <label htmlFor="prof-name" className={LABEL_CLASS}>
            Nama Lengkap
          </label>
          <input
            id="prof-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={INPUT_CLASS}
            required
          />
        </div>
        <div>
          <label htmlFor="prof-init" className={LABEL_CLASS}>
            Inisial
          </label>
          <input
            id="prof-init"
            type="text"
            maxLength={3}
            value={initials}
            onChange={(e) => setInitials(e.target.value)}
            className={`${INPUT_CLASS} uppercase`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="prof-role" className={LABEL_CLASS}>
            Peran Utama
          </label>
          <input
            id="prof-role"
            type="text"
            value={roleLine}
            onChange={(e) => setRoleLine(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="prof-location" className={LABEL_CLASS}>
            Lokasi
          </label>
          <input
            id="prof-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="prof-focus" className={LABEL_CLASS}>
          Fokus Singkat
        </label>
        <input
          id="prof-focus"
          type="text"
          value={focusLine}
          onChange={(e) => setFocusLine(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="prof-headline" className={LABEL_CLASS}>
          Headline Hero
        </label>
        <input
          id="prof-headline"
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <label htmlFor="prof-hero-desc" className={LABEL_CLASS}>
          Deskripsi Hero
        </label>
        <textarea
          id="prof-hero-desc"
          rows={3}
          value={heroDescription}
          onChange={(e) => setHeroDescription(e.target.value)}
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      <div className="space-y-3 border-t border-white/8 pt-4">
        <p className="text-xs font-semibold text-[#00C2FF]">Cerita di Bagian About</p>
        <div>
          <label htmlFor="prof-about-0" className={LABEL_CLASS}>
            Paragraf 1 (Identitas)
          </label>
          <textarea
            id="prof-about-0"
            rows={2}
            value={about0}
            onChange={(e) => setAbout0(e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>
        <div>
          <label htmlFor="prof-about-1" className={LABEL_CLASS}>
            Paragraf 2 (Ketertarikan)
          </label>
          <textarea
            id="prof-about-1"
            rows={2}
            value={about1}
            onChange={(e) => setAbout1(e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>
        <div>
          <label htmlFor="prof-about-2" className={LABEL_CLASS}>
            Paragraf 3 (Gaya Kerja)
          </label>
          <textarea
            id="prof-about-2"
            rows={2}
            value={about2}
            onChange={(e) => setAbout2(e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-6 text-sm font-semibold text-[#F5F7FF] shadow-[0_8px_28px_rgba(66,99,255,0.35)] transition-colors hover:bg-[#5271FF]"
      >
        <Check className="h-4 w-4" />
        <span>Simpan Perubahan Profil</span>
      </button>
    </form>
  );
}

function SkillsTab({ onToast }: { onToast: (msg: string) => void }) {
  const { skills, addSkill, updateSkill, deleteSkill, editingItemId, clearEditingItem } =
    usePortfolio();
  const [formId, setFormId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategoryKey>('technical');
  const [description, setDescription] = useState('');
  const [useLevel, setUseLevel] = useState(false);
  const [level, setLevel] = useState(70);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!editingItemId) return;
    const target = skills.find((s) => s.id === editingItemId);
    if (target) {
      setFormId(target.id);
      setName(target.name);
      setCategory(target.category);
      setDescription(target.description);
      setUseLevel(typeof target.level === 'number');
      setLevel(typeof target.level === 'number' ? target.level : 70);
    }
    clearEditingItem();
  }, [clearEditingItem, editingItemId, skills]);

  const resetForm = () => {
    setFormId(null);
    setName('');
    setCategory('technical');
    setDescription('');
    setUseLevel(false);
    setLevel(70);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const payload = {
      name: trimmedName,
      category,
      description: description.trim() || 'Keahlian dalam pengembangan dan kolaborasi.',
      level: useLevel ? level : null,
    };

    if (formId) {
      updateSkill(formId, payload);
      onToast(`Skill "${trimmedName}" diperbarui`);
    } else {
      addSkill(payload);
      onToast(`Skill "${trimmedName}" ditambahkan`);
    }
    playSoftSwingTick(1);
    resetForm();
  };

  const startEdit = (id: string) => {
    const target = skills.find((s) => s.id === id);
    if (!target) return;
    setFormId(target.id);
    setName(target.name);
    setCategory(target.category);
    setDescription(target.description);
    setUseLevel(typeof target.level === 'number');
    setLevel(typeof target.level === 'number' ? target.level : 70);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-white/10 bg-[#151D30]/75 p-4"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#F5F7FF]">
            {formId ? 'Edit Skill' : 'Tambah Skill Baru'}
          </p>
          {formId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#A1A9BA] hover:text-[#F5F7FF]"
            >
              Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="skill-name" className={LABEL_CLASS}>
              Nama Skill
            </label>
            <input
              id="skill-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Power BI / Python"
              className={INPUT_CLASS}
              required
            />
          </div>
          <div>
            <label htmlFor="skill-cat" className={LABEL_CLASS}>
              Kategori
            </label>
            <select
              id="skill-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategoryKey)}
              className={INPUT_CLASS}
            >
              {SKILL_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key} className="bg-[#080B14]">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="skill-desc" className={LABEL_CLASS}>
            Deskripsi Singkat
          </label>
          <input
            id="skill-desc"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jelaskan singkat penggunaan atau tingkat keahlian"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#DCE4FF]">
            <input
              type="checkbox"
              checked={useLevel}
              onChange={(e) => setUseLevel(e.target.checked)}
              className="h-4 w-4 rounded accent-[#4263FF]"
            />
            <span>Tampilkan persentase level</span>
          </label>
          {useLevel && (
            <span className="font-mono text-xs tabular-nums text-[#00C2FF]">
              {level}%
            </span>
          )}
        </div>

        {useLevel && (
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            aria-label="Persentase level skill"
            className="w-full accent-[#4263FF]"
          />
        )}

        <button
          type="submit"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
        >
          {formId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{formId ? 'Simpan Perubahan' : 'Tambahkan Skill'}</span>
        </button>
      </form>

      <div className="space-y-2">
        <p className="text-xs font-medium text-[#A1A9BA]">
          Daftar Skill ({skills.length})
        </p>
        <div className="divide-y divide-white/6 rounded-2xl border border-white/8 bg-[#101727]/60">
          {skills.map((skill) => {
            const catLabel =
              SKILL_CATEGORIES.find((c) => c.key === skill.category)?.shortLabel ??
              skill.category;
            return (
              <div
                key={skill.id}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F5F7FF]">
                    {skill.name}
                  </p>
                  <p className="truncate text-xs text-[#A1A9BA]">
                    {catLabel}
                    {typeof skill.level === 'number' ? ` · ${skill.level}%` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(skill.id)}
                    aria-label={`Edit ${skill.name}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  {confirmDeleteId === skill.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        deleteSkill(skill.id);
                        setConfirmDeleteId(null);
                        onToast(`Skill "${skill.name}" dihapus`);
                      }}
                      className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/35"
                    >
                      Hapus
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(skill.id)}
                      aria-label={`Hapus ${skill.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-rose-400/50 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ExperienceTab({ onToast }: { onToast: (msg: string) => void }) {
  const {
    experiences,
    addExperience,
    updateExperience,
    deleteExperience,
    editingItemId,
    clearEditingItem,
  } = usePortfolio();

  const [formId, setFormId] = useState<string | null>(null);
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [period, setPeriod] = useState('1 Tahun');
  const [category, setCategory] = useState('Kepemimpinan');
  const [icon, setIcon] = useState<ExperienceItem['icon']>('rocket');
  const [description, setDescription] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!editingItemId) return;
    const target = experiences.find((e) => e.id === editingItemId);
    if (target) {
      setFormId(target.id);
      setRole(target.role);
      setOrganization(target.organization);
      setPeriod(target.period);
      setCategory(target.category);
      setIcon(target.icon);
      setDescription(target.description);
    }
    clearEditingItem();
  }, [clearEditingItem, editingItemId, experiences]);

  const resetForm = () => {
    setFormId(null);
    setRole('');
    setOrganization('');
    setPeriod('1 Tahun');
    setCategory('Kepemimpinan');
    setIcon('rocket');
    setDescription('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedRole = role.trim();
    const trimmedOrg = organization.trim();
    if (!trimmedRole || !trimmedOrg) return;

    const payload = {
      role: trimmedRole,
      organization: trimmedOrg,
      period: period.trim() || '1 Tahun',
      category: category.trim() || 'Organisasi',
      icon,
      description: description.trim() || 'Berkontribusi aktif dalam pelaksanaan program dan koordinasi tim.',
    };

    if (formId) {
      updateExperience(formId, payload);
      onToast(`Experience "${trimmedRole}" diperbarui`);
    } else {
      addExperience(payload);
      onToast(`Experience "${trimmedRole}" ditambahkan`);
    }
    playSoftSwingTick(2);
    resetForm();
  };

  const startEdit = (id: string) => {
    const target = experiences.find((e) => e.id === id);
    if (!target) return;
    setFormId(target.id);
    setRole(target.role);
    setOrganization(target.organization);
    setPeriod(target.period);
    setCategory(target.category);
    setIcon(target.icon);
    setDescription(target.description);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-white/10 bg-[#151D30]/75 p-4"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#F5F7FF]">
            {formId ? 'Edit Experience' : 'Tambah Experience Baru'}
          </p>
          {formId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#A1A9BA] hover:text-[#F5F7FF]"
            >
              Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="exp-role" className={LABEL_CLASS}>
              Jabatan / Peran
            </label>
            <input
              id="exp-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Contoh: Ketua Divisi"
              className={INPUT_CLASS}
              required
            />
          </div>
          <div>
            <label htmlFor="exp-org" className={LABEL_CLASS}>
              Organisasi / Acara
            </label>
            <input
              id="exp-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Contoh: BizCourse 3"
              className={INPUT_CLASS}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="exp-period" className={LABEL_CLASS}>
              Durasi
            </label>
            <input
              id="exp-period"
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="1 Tahun"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="exp-cat" className={LABEL_CLASS}>
              Kategori
            </label>
            <input
              id="exp-cat"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Kepemimpinan"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="exp-icon" className={LABEL_CLASS}>
              Tema ID Card
            </label>
            <select
              id="exp-icon"
              value={icon}
              onChange={(e) => setIcon(e.target.value as ExperienceItem['icon'])}
              className={INPUT_CLASS}
            >
              {EXPERIENCE_ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#080B14]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="exp-desc" className={LABEL_CLASS}>
            Deskripsi Peran
          </label>
          <textarea
            id="exp-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ceritakan tanggung jawab dan kontribusi Anda..."
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
        >
          {formId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{formId ? 'Simpan Perubahan' : 'Tambahkan Experience'}</span>
        </button>
      </form>

      <div className="space-y-2">
        <p className="text-xs font-medium text-[#A1A9BA]">
          Daftar Experience ({experiences.length})
        </p>
        <div className="divide-y divide-white/6 rounded-2xl border border-white/8 bg-[#101727]/60">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#F5F7FF]">
                  {exp.role}
                </p>
                <p className="truncate text-xs text-[#A1A9BA]">
                  {exp.organization} · {exp.period}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(exp.id)}
                  aria-label={`Edit ${exp.role}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                {confirmDeleteId === exp.id ? (
                  <button
                    type="button"
                    onClick={() => {
                      deleteExperience(exp.id);
                      setConfirmDeleteId(null);
                      onToast(`Experience "${exp.role}" dihapus`);
                    }}
                    className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/35"
                  >
                    Hapus
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(exp.id)}
                    aria-label={`Hapus ${exp.role}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-rose-400/50 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsTab({ onToast }: { onToast: (msg: string) => void }) {
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    editingItemId,
    clearEditingItem,
  } = usePortfolio();

  const [formId, setFormId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [image, setImage] = useState(DEFAULT_PROJECT_IMAGE);
  const [imgError, setImgError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!editingItemId) return;
    const target = projects.find((p) => p.id === editingItemId);
    if (target) {
      setFormId(target.id);
      setTitle(target.title);
      setCategory(target.category);
      setYear(target.year);
      setShortDescription(target.shortDescription);
      setFullDescription(target.fullDescription);
      setTechnologiesText(target.technologies.join(', '));
      setHighlightsText(target.highlights.join('\n'));
      setGithubUrl(target.githubUrl === '#' ? '' : target.githubUrl);
      setLiveDemoUrl(target.liveDemoUrl === '#' ? '' : target.liveDemoUrl);
      setImage(target.image);
    }
    clearEditingItem();
  }, [clearEditingItem, editingItemId, projects]);

  const resetForm = () => {
    setFormId(null);
    setTitle('');
    setCategory('Web Development');
    setYear(String(new Date().getFullYear()));
    setShortDescription('');
    setFullDescription('');
    setTechnologiesText('');
    setHighlightsText('');
    setGithubUrl('');
    setLiveDemoUrl('');
    setImage(DEFAULT_PROJECT_IMAGE);
    setImgError(null);
  };

  const handleImagePick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImgError(null);
    readAndCompressImage(
      file,
      1100,
      (dataUrl) => {
        setImage(dataUrl);
        onToast('Thumbnail proyek siap disimpan');
      },
      (msg) => setImgError(msg)
    );
    event.target.value = '';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const technologies = technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const highlights = highlightsText
      .split('\n')
      .map((h) => h.trim())
      .filter(Boolean);

    const payload = {
      title: trimmedTitle,
      category: category.trim() || 'Digital Project',
      year: year.trim() || String(new Date().getFullYear()),
      shortDescription:
        shortDescription.trim() || 'Proyek eksplorasi dan pengembangan solusi digital.',
      fullDescription:
        fullDescription.trim() ||
        shortDescription.trim() ||
        'Proyek eksplorasi dan pengembangan solusi digital.',
      highlights:
        highlights.length > 0
          ? highlights
          : ['Perancangan konsep dan implementasi fitur utama'],
      technologies: technologies.length > 0 ? technologies : ['Web', 'Design'],
      image: image.trim() || DEFAULT_PROJECT_IMAGE,
      imageAlt: `Thumbnail proyek ${trimmedTitle}`,
      visualNote: 'Dokumentasi proyek yang dikelola langsung melalui studio portfolio.',
      githubUrl: githubUrl.trim() || '#',
      liveDemoUrl: liveDemoUrl.trim() || '#',
      featured: false,
    };

    if (formId) {
      updateProject(formId, payload);
      onToast(`Proyek "${trimmedTitle}" diperbarui`);
    } else {
      addProject(payload);
      onToast(`Proyek "${trimmedTitle}" ditambahkan`);
    }
    playSoftSwingTick(3);
    resetForm();
  };

  const startEdit = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    setFormId(target.id);
    setTitle(target.title);
    setCategory(target.category);
    setYear(target.year);
    setShortDescription(target.shortDescription);
    setFullDescription(target.fullDescription);
    setTechnologiesText(target.technologies.join(', '));
    setHighlightsText(target.highlights.join('\n'));
    setGithubUrl(target.githubUrl === '#' ? '' : target.githubUrl);
    setLiveDemoUrl(target.liveDemoUrl === '#' ? '' : target.liveDemoUrl);
    setImage(target.image);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-white/10 bg-[#151D30]/75 p-4"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#F5F7FF]">
            {formId ? 'Edit Proyek' : 'Tambah Proyek Baru'}
          </p>
          {formId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#A1A9BA] hover:text-[#F5F7FF]"
            >
              Batal Edit
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#080B14]">
            <img
              src={image}
              alt="Preview thumbnail"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="editor-project-thumb"
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#080B14]/80 px-3 text-xs font-medium text-[#F5F7FF] hover:border-[#00C2FF]/60"
            >
              <ImagePlus className="h-3.5 w-3.5 text-[#00C2FF]" />
              <span>Upload Thumbnail</span>
            </label>
            <input
              id="editor-project-thumb"
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              className="sr-only"
            />
            {imgError && (
              <p role="alert" className="text-[11px] text-rose-400">
                {imgError}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="proj-title" className={LABEL_CLASS}>
            Judul Proyek
          </label>
          <input
            id="proj-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Dashboard Penjualan Excel"
            className={INPUT_CLASS}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="proj-cat" className={LABEL_CLASS}>
              Kategori
            </label>
            <input
              id="proj-cat"
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Web Development"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="proj-year" className={LABEL_CLASS}>
              Tahun
            </label>
            <input
              id="proj-year"
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2026"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="proj-short" className={LABEL_CLASS}>
            Ringkasan Singkat
          </label>
          <textarea
            id="proj-short"
            rows={2}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            placeholder="Tampil di kartu proyek"
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="proj-full" className={LABEL_CLASS}>
            Deskripsi Lengkap (Modal Detail)
          </label>
          <textarea
            id="proj-full"
            rows={2}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            placeholder="Penjelasan lebih detail mengenai tujuan dan proses proyek"
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="proj-tech" className={LABEL_CLASS}>
            Teknologi / Tools (pisahkan koma)
          </label>
          <input
            id="proj-tech"
            type="text"
            value={technologiesText}
            onChange={(e) => setTechnologiesText(e.target.value)}
            placeholder="React, Excel, PivotTable, Figma"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="proj-highlights" className={LABEL_CLASS}>
            Highlight / Poin Penting (satu per baris)
          </label>
          <textarea
            id="proj-highlights"
            rows={2}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            placeholder={'Desain responsif penuh\nIntegrasi dashboard interaktif'}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="proj-github" className={LABEL_CLASS}>
              Link GitHub (opsional)
            </label>
            <input
              id="proj-github"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/..."
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="proj-demo" className={LABEL_CLASS}>
              Link Live Demo (opsional)
            </label>
            <input
              id="proj-demo"
              type="url"
              value={liveDemoUrl}
              onChange={(e) => setLiveDemoUrl(e.target.value)}
              placeholder="https://..."
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
        >
          {formId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{formId ? 'Simpan Perubahan' : 'Tambahkan Proyek'}</span>
        </button>
      </form>

      <div className="space-y-2">
        <p className="text-xs font-medium text-[#A1A9BA]">
          Daftar Proyek ({projects.length})
        </p>
        <div className="divide-y divide-white/6 rounded-2xl border border-white/8 bg-[#101727]/60">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#F5F7FF]">
                  {proj.number} · {proj.title}
                </p>
                <p className="truncate text-xs text-[#A1A9BA]">
                  {proj.category} · {proj.year}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(proj.id)}
                  aria-label={`Edit ${proj.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                {confirmDeleteId === proj.id ? (
                  <button
                    type="button"
                    onClick={() => {
                      deleteProject(proj.id);
                      setConfirmDeleteId(null);
                      onToast(`Proyek "${proj.title}" dihapus`);
                    }}
                    className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/35"
                  >
                    Hapus
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(proj.id)}
                    aria-label={`Hapus ${proj.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-rose-400/50 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PIN_LENGTH = 6;
const MAX_ATTEMPTS = 5;
const COOLDOWN_SECONDS = 30;

function PinLockGate({ onUnlocked }: { onUnlocked: () => void }) {
  const { verifyAndUnlock } = usePortfolio();
  const [pin, setPin] = useState('');
  const [showDigits, setShowDigits] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [checking, setChecking] = useState(false);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    hiddenInputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownLeft((prev) => {
        if (prev <= 1) {
          setAttempts(0);
          setError(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const submitPin = async (candidate: string) => {
    if (checking || cooldownLeft > 0 || candidate.length !== PIN_LENGTH) return;
    setChecking(true);
    const ok = await verifyAndUnlock(candidate);
    setChecking(false);

    if (ok) {
      setError(null);
      setPin('');
      playSoftSwingTick(4);
      onUnlocked();
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setShakeKey((k) => k + 1);
      setPin('');
      playSoftSwingTick(0);
      if (nextAttempts >= MAX_ATTEMPTS) {
        setCooldownLeft(COOLDOWN_SECONDS);
        setError(`Terlalu banyak percobaan. Tunggu ${COOLDOWN_SECONDS} detik.`);
      } else {
        setError(`PIN salah (${nextAttempts}/${MAX_ATTEMPTS}). Silakan coba lagi.`);
      }
      hiddenInputRef.current?.focus();
    }
  };

  const handleDigit = (digit: string) => {
    if (cooldownLeft > 0 || checking || pin.length >= PIN_LENGTH) return;
    setError(null);
    playSoftSwingTick(Number(digit) % 5);
    const next = `${pin}${digit}`;
    setPin(next);
    if (next.length === PIN_LENGTH) {
      void submitPin(next);
    }
  };

  const handleBackspace = () => {
    if (cooldownLeft > 0 || checking || pin.length === 0) return;
    setError(null);
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (cooldownLeft > 0 || checking) return;
    setError(null);
    setPin('');
    hiddenInputRef.current?.focus();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (cooldownLeft > 0 || checking) return;
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, PIN_LENGTH);
    setError(null);
    setPin(digitsOnly);
    if (digitsOnly.length === PIN_LENGTH) {
      void submitPin(digitsOnly);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00C2FF]/35 bg-[#00C2FF]/12 text-[#00C2FF] shadow-[0_0_32px_rgba(0,194,255,0.2)]">
        <ShieldCheck className="h-8 w-8" />
      </div>

      <h3 className="font-display mt-5 text-xl font-bold text-[#F5F7FF]">
        Verifikasi PIN Editor
      </h3>
      <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#A1A9BA]">
        Masukkan 6 digit PIN keamanan untuk membuka akses edit profil, skill, experience, dan proyek.
      </p>

      {/* Keyboard-accessible hidden numeric input linked to dot box */}
      <input
        ref={hiddenInputRef}
        type="password"
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={PIN_LENGTH}
        value={pin}
        onChange={handleInputChange}
        disabled={cooldownLeft > 0 || checking}
        aria-label="Masukkan 6 digit PIN editor"
        className="sr-only"
      />

      {/* Visual PIN dots */}
      <motion.div
        key={shakeKey}
        animate={shakeKey > 0 ? { x: [0, -10, 10, -7, 7, -3, 3, 0] } : undefined}
        transition={{ duration: 0.42 }}
        onClick={() => hiddenInputRef.current?.focus()}
        className="mt-7 flex cursor-text items-center justify-center gap-3"
      >
        {Array.from({ length: PIN_LENGTH }).map((_, idx) => {
          const filled = idx < pin.length;
          return (
            <div
              key={idx}
              className={`flex h-12 w-10 items-center justify-center rounded-xl border text-base font-bold transition-all duration-150 ${
                filled
                  ? 'border-[#00C2FF] bg-[#00C2FF]/15 text-[#F5F7FF] shadow-[0_0_16px_rgba(0,194,255,0.25)]'
                  : 'border-white/15 bg-[#151D30]/80 text-[#A1A9BA]'
              }`}
            >
              {filled ? (
                showDigits ? (
                  <span className="font-mono">{pin[idx]}</span>
                ) : (
                  <span className="h-2.5 w-2.5 rounded-full bg-[#00C2FF]" />
                )
              ) : null}
            </div>
          );
        })}
      </motion.div>

      <button
        type="button"
        onClick={() => setShowDigits((prev) => !prev)}
        className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#A1A9BA] transition-colors hover:text-[#F5F7FF]"
      >
        {showDigits ? (
          <>
            <EyeOff className="h-3.5 w-3.5" />
            <span>Sembunyikan Angka</span>
          </>
        ) : (
          <>
            <Eye className="h-3.5 w-3.5" />
            <span>Lihat Angka</span>
          </>
        )}
      </button>

      <div className="mt-3 min-h-[20px]">
        {error && (
          <p role="alert" className="text-xs font-medium text-rose-400">
            {cooldownLeft > 0
              ? `Terlalu banyak percobaan. Tunggu ${cooldownLeft} detik.`
              : error}
          </p>
        )}
      </div>

      {/* Tactile 3×4 numeric keypad */}
      <div className="mt-5 grid w-full max-w-[264px] grid-cols-3 gap-2.5">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <motion.button
            key={digit}
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={cooldownLeft > 0 || checking}
            onClick={() => handleDigit(digit)}
            className="flex h-13 items-center justify-center rounded-2xl border border-white/10 bg-[#151D30]/85 font-display text-lg font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/55 hover:bg-[#1A2540] disabled:opacity-45"
          >
            {digit}
          </motion.button>
        ))}

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          disabled={cooldownLeft > 0 || checking || pin.length === 0}
          onClick={handleClear}
          className="flex h-13 items-center justify-center rounded-2xl border border-white/10 bg-[#101727]/85 text-xs font-semibold text-[#A1A9BA] transition-colors hover:border-white/25 hover:text-[#F5F7FF] disabled:opacity-40"
        >
          Clear
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          disabled={cooldownLeft > 0 || checking}
          onClick={() => handleDigit('0')}
          className="flex h-13 items-center justify-center rounded-2xl border border-white/10 bg-[#151D30]/85 font-display text-lg font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/55 hover:bg-[#1A2540] disabled:opacity-45"
        >
          0
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          disabled={cooldownLeft > 0 || checking || pin.length === 0}
          onClick={handleBackspace}
          aria-label="Hapus satu digit"
          className="flex h-13 items-center justify-center rounded-2xl border border-white/10 bg-[#101727]/85 text-[#A1A9BA] transition-colors hover:border-white/25 hover:text-[#F5F7FF] disabled:opacity-40"
        >
          <Delete className="h-4.5 w-4.5" />
        </motion.button>
      </div>
    </div>
  );
}

export function PortfolioEditorDrawer({
  onOpenResume,
}: {
  onOpenResume?: () => void;
}) {
  const {
    editorOpen,
    editorTab,
    isEditorUnlocked,
    closeEditor,
    lockEditor,
    setEditorTab,
    hasCustomData,
    storageWarning,
    resetAllData,
    exportBackupJson,
    importBackupJson,
  } = usePortfolio();

  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  useEffect(() => {
    if (!editorOpen) {
      setConfirmReset(false);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeEditor();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeEditor, editorOpen]);

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh');
  };

  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importBackupJson(reader.result);
        if (res.ok) {
          showToast('Data berhasil diimpor!');
        } else {
          showToast(res.error ?? 'Gagal mengimpor file.');
        }
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <AnimatePresence>
      {editorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeEditor}
          className="fixed inset-0 z-[70] flex justify-end bg-[#04060B]/75 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-editor-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-white/12 bg-[#0B101D]/96 shadow-[0_0_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5">
              <div>
                <h2
                  id="portfolio-editor-title"
                  className="font-display text-lg font-bold text-[#F5F7FF]"
                >
                  Kelola Portfolio
                </h2>
                <p className="mt-0.5 text-xs text-[#A1A9BA]">
                  Tersimpan otomatis di browser ini · Gunakan Ekspor untuk cadangan.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {isEditorUnlocked && (
                  <button
                    type="button"
                    onClick={() => {
                      lockEditor();
                      showToast('Mode edit dikunci');
                    }}
                    aria-label="Kunci mode edit"
                    title="Kunci Editor"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-[#151D30] px-3 text-xs font-medium text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Kunci</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeEditor}
                  aria-label="Tutup editor portfolio"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#151D30] text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/60 hover:text-[#F5F7FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isEditorUnlocked ? (
              <PinLockGate onUnlocked={() => showToast('PIN benar! Mode edit terbuka')} />
            ) : (
              <>
                {/* Backup, CV preview & Reset toolbar */}
                <div className="flex flex-wrap items-center gap-2 border-b border-white/8 px-6 py-3">
                  {onOpenResume && (
                    <button
                      type="button"
                      onClick={() => {
                        closeEditor();
                        onOpenResume();
                      }}
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#4263FF] px-3 text-[11px] font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Lihat CV</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-[#151D30]/80 px-3 text-[11px] font-medium text-[#DCE4FF] transition-colors hover:border-[#00C2FF]/50"
                  >
                    <Download className="h-3.5 w-3.5 text-[#00C2FF]" />
                    <span>Ekspor</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-[#151D30]/80 px-3 text-[11px] font-medium text-[#DCE4FF] transition-colors hover:border-[#00C2FF]/50"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#4263FF]" />
                    <span>Impor</span>
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImport}
                    className="sr-only"
                  />

                  {hasCustomData && (
                    confirmReset ? (
                      <div className="ml-auto flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            resetAllData();
                            setConfirmReset(false);
                            showToast('Semua data kembali ke default');
                          }}
                          className="rounded-full bg-rose-500/20 px-3 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/35"
                        >
                          Yakin Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="text-[11px] text-[#A1A9BA] hover:text-[#F5F7FF]"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="ml-auto inline-flex min-h-[32px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 px-3 text-[11px] font-medium text-[#A1A9BA] transition-colors hover:border-rose-400/50 hover:text-rose-300"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset</span>
                      </button>
                    )
                  )}
                </div>

                {/* Segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Menu kelola portfolio"
                  className="grid grid-cols-5 gap-1 border-b border-white/8 px-5 py-3"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = editorTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setEditorTab(tab.key)}
                        className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-xs font-semibold transition-all ${
                          active
                            ? 'bg-[#4263FF] text-[#F5F7FF] shadow-[0_4px_16px_rgba(66,99,255,0.3)]'
                            : 'bg-[#151D30]/55 text-[#A1A9BA] hover:text-[#F5F7FF]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Scrollable content body */}
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {storageWarning && (
                    <p
                      role="alert"
                      className="mb-4 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200"
                    >
                      {storageWarning}
                    </p>
                  )}

                  {editorTab === 'profile' && <ProfileTab onToast={showToast} />}
                  {editorTab === 'skills' && <SkillsTab onToast={showToast} />}
                  {editorTab === 'experience' && <ExperienceTab onToast={showToast} />}
                  {editorTab === 'projects' && <ProjectsTab onToast={showToast} />}
                  {editorTab === 'more' && <EditorMoreTab onToast={showToast} />}
                </div>
              </>
            )}

            {/* Subtle save toast inside drawer */}
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="pointer-events-none absolute right-6 bottom-5 left-6 flex justify-center"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#00C2FF]/45 bg-[#080B14]/95 px-4 py-2 text-xs font-semibold text-[#00C2FF] shadow-xl">
                    <Check className="h-3.5 w-3.5" />
                    <span>{toast}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Compact floating button in the bottom-right corner so the user can open the editor anytime
 * without adding clutter to the 3-zone navbar.
 */
export function EditorLauncherButton() {
  const { openEditor, isEditorUnlocked } = usePortfolio();

  return (
    <motion.button
      type="button"
      onClick={() => openEditor('profile')}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Kelola dan edit portfolio"
      className="fixed right-5 bottom-5 z-40 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#00C2FF]/40 bg-[#0B101D]/88 px-4 text-xs font-semibold text-[#F5F7FF] shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(0,194,255,0.18)] backdrop-blur-xl transition-colors hover:border-[#00C2FF] hover:bg-[#101727]"
    >
      {isEditorUnlocked ? (
        <Pencil className="h-3.5 w-3.5 text-[#00C2FF]" />
      ) : (
        <Lock className="h-3.5 w-3.5 text-[#00C2FF]" />
      )}
      <span>Kelola</span>
    </motion.button>
  );
}
