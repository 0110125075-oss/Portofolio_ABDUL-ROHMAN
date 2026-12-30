import { FormEvent, useState } from 'react';
import { Award, Check, GraduationCap, Mail, Pencil, Plus, Trash2 } from 'lucide-react';
import { CertificateItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { playSoftSwingTick } from '../utils/cuteSounds';

const INPUT_CLASS =
  'w-full rounded-xl border border-white/10 bg-[#080B14]/80 px-3.5 py-2.5 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none';
const LABEL_CLASS = 'mb-1.5 block text-xs font-medium text-[#DCE4FF]';

type MoreSection = 'education' | 'certificates' | 'contacts';

const CERT_CATEGORIES: { value: CertificateItem['category']; label: string }[] = [
  { value: 'award', label: 'Award' },
  { value: 'leadership', label: 'Leadership' },
  { value: 'event', label: 'Event' },
  { value: 'volunteer', label: 'Volunteer' },
  { value: 'training', label: 'Training' },
];

export function EditorMoreTab({ onToast }: { onToast: (msg: string) => void }) {
  const [section, setSection] = useState<MoreSection>('education');

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/8 bg-[#101727]/80 p-1">
        <button
          type="button"
          onClick={() => setSection('education')}
          className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
            section === 'education'
              ? 'bg-[#00C2FF] text-[#080B14]'
              : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
          }`}
        >
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Pendidikan</span>
        </button>
        <button
          type="button"
          onClick={() => setSection('certificates')}
          className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
            section === 'certificates'
              ? 'bg-[#00C2FF] text-[#080B14]'
              : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
          }`}
        >
          <Award className="h-3.5 w-3.5" />
          <span>Sertifikat</span>
        </button>
        <button
          type="button"
          onClick={() => setSection('contacts')}
          className={`inline-flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
            section === 'contacts'
              ? 'bg-[#00C2FF] text-[#080B14]'
              : 'text-[#A1A9BA] hover:text-[#F5F7FF]'
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Kontak</span>
        </button>
      </div>

      {section === 'education' && <EducationManager onToast={onToast} />}
      {section === 'certificates' && <CertificatesManager onToast={onToast} />}
      {section === 'contacts' && <ContactsManager onToast={onToast} />}
    </div>
  );
}

function EducationManager({ onToast }: { onToast: (msg: string) => void }) {
  const { education, addEducation, updateEducation, deleteEducation } = usePortfolio();
  const [formId, setFormId] = useState<string | null>(null);
  const [institution, setInstitution] = useState('');
  const [level, setLevel] = useState('Universitas');
  const [period, setPeriod] = useState('2026');
  const [program, setProgram] = useState('');
  const [description, setDescription] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const resetForm = () => {
    setFormId(null);
    setInstitution('');
    setLevel('Universitas');
    setPeriod('2026');
    setProgram('');
    setDescription('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!institution.trim()) return;
    const payload = {
      institution: institution.trim(),
      level: level.trim() || 'Pendidikan',
      period: period.trim() || 'Saat Ini',
      program: program.trim() || undefined,
      description: description.trim(),
    };
    if (formId) {
      updateEducation(formId, payload);
      onToast('Pendidikan diperbarui & tersinkron ke CV');
    } else {
      addEducation(payload);
      onToast('Pendidikan ditambahkan & tersinkron ke CV');
    }
    playSoftSwingTick(1);
    resetForm();
  };

  const startEdit = (id: string) => {
    const target = education.find((e) => e.id === id);
    if (!target) return;
    setFormId(target.id);
    setInstitution(target.institution);
    setLevel(target.level);
    setPeriod(target.period);
    setProgram(target.program ?? '');
    setDescription(target.description);
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-white/10 bg-[#151D30]/75 p-4"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#F5F7FF]">
            {formId ? 'Edit Pendidikan' : 'Tambah Pendidikan'}
          </p>
          {formId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#A1A9BA] hover:text-[#F5F7FF]"
            >
              Batal
            </button>
          )}
        </div>
        <div>
          <label htmlFor="edu-inst" className={LABEL_CLASS}>
            Institusi / Sekolah
          </label>
          <input
            id="edu-inst"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="Contoh: STT Terpadu Nurul Fikri"
            className={INPUT_CLASS}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="edu-level" className={LABEL_CLASS}>
              Jenjang
            </label>
            <input
              id="edu-level"
              type="text"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="edu-period" className={LABEL_CLASS}>
              Periode
            </label>
            <input
              id="edu-period"
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="2024 – Sekarang"
              className={INPUT_CLASS}
            />
          </div>
        </div>
        <div>
          <label htmlFor="edu-prog" className={LABEL_CLASS}>
            Program Studi / Jurusan (opsional)
          </label>
          <input
            id="edu-prog"
            type="text"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            placeholder="Contoh: S1 Sistem Informasi"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="edu-desc" className={LABEL_CLASS}>
            Deskripsi Singkat
          </label>
          <textarea
            id="edu-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={`${INPUT_CLASS} resize-y`}
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] hover:bg-[#5271FF]"
        >
          {formId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{formId ? 'Simpan Pendidikan' : 'Tambahkan Pendidikan'}</span>
        </button>
      </form>

      <div className="divide-y divide-white/6 rounded-2xl border border-white/8 bg-[#101727]/60">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="flex items-center justify-between gap-3 px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F5F7FF]">
                {edu.institution}
              </p>
              <p className="truncate text-xs text-[#A1A9BA]">
                {edu.program ? `${edu.program} · ` : ''}
                {edu.period}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => startEdit(edu.id)}
                aria-label={`Edit ${edu.institution}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              {confirmDeleteId === edu.id ? (
                <button
                  type="button"
                  onClick={() => {
                    deleteEducation(edu.id);
                    setConfirmDeleteId(null);
                    onToast('Pendidikan dihapus & CV diperbarui');
                  }}
                  className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-300"
                >
                  Hapus
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(edu.id)}
                  aria-label={`Hapus ${edu.institution}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] hover:border-rose-400/50 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CertificatesManager({ onToast }: { onToast: (msg: string) => void }) {
  const { certificates, addCertificate, updateCertificate, deleteCertificate } =
    usePortfolio();
  const [formId, setFormId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('2026');
  const [category, setCategory] = useState<CertificateItem['category']>('training');
  const [roleOrNote, setRoleOrNote] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const resetForm = () => {
    setFormId(null);
    setTitle('');
    setIssuer('');
    setDate('2026');
    setCategory('training');
    setRoleOrNote('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !issuer.trim()) return;
    const categoryLabel =
      CERT_CATEGORIES.find((c) => c.value === category)?.label ?? 'Training';
    const existing = formId ? certificates.find((c) => c.id === formId) : undefined;
    const payload: Omit<CertificateItem, 'id'> = {
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || '2026',
      category,
      categoryLabel,
      roleOrNote: roleOrNote.trim() || categoryLabel,
      certificateNumber: existing?.certificateNumber,
      previewImage:
        existing?.previewImage || '/assets/certificates/webinar_excel.png',
      fileUrl: existing?.fileUrl || '#certificates',
      fileType: existing?.fileType || 'image',
    };
    if (formId) {
      updateCertificate(formId, payload);
      onToast('Sertifikat diperbarui & tersinkron ke CV');
    } else {
      addCertificate(payload);
      onToast('Sertifikat ditambahkan & tersinkron ke CV');
    }
    playSoftSwingTick(2);
    resetForm();
  };

  const startEdit = (id: string) => {
    const target = certificates.find((c) => c.id === id);
    if (!target) return;
    setFormId(target.id);
    setTitle(target.title);
    setIssuer(target.issuer);
    setDate(target.date);
    setCategory(target.category);
    setRoleOrNote(target.roleOrNote);
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-white/10 bg-[#151D30]/75 p-4"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-bold text-[#F5F7FF]">
            {formId ? 'Edit Sertifikat' : 'Tambah Sertifikat'}
          </p>
          {formId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#A1A9BA] hover:text-[#F5F7FF]"
            >
              Batal
            </button>
          )}
        </div>
        <div>
          <label htmlFor="cert-title" className={LABEL_CLASS}>
            Judul Sertifikat / Penghargaan
          </label>
          <input
            id="cert-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Google Data Analytics"
            className={INPUT_CLASS}
            required
          />
        </div>
        <div>
          <label htmlFor="cert-issuer" className={LABEL_CLASS}>
            Penerbit / Penyelenggara
          </label>
          <input
            id="cert-issuer"
            type="text"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="Contoh: Coursera / Dicoding"
            className={INPUT_CLASS}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="cert-date" className={LABEL_CLASS}>
              Tanggal / Tahun
            </label>
            <input
              id="cert-date"
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="cert-cat" className={LABEL_CLASS}>
              Kategori
            </label>
            <select
              id="cert-cat"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as CertificateItem['category'])
              }
              className={INPUT_CLASS}
            >
              {CERT_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value} className="bg-[#080B14]">
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="cert-note" className={LABEL_CLASS}>
            Peran / Keterangan
          </label>
          <input
            id="cert-note"
            type="text"
            value={roleOrNote}
            onChange={(e) => setRoleOrNote(e.target.value)}
            placeholder="Contoh: Peserta / Juara I / Panitia"
            className={INPUT_CLASS}
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] hover:bg-[#5271FF]"
        >
          {formId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{formId ? 'Simpan Sertifikat' : 'Tambahkan Sertifikat'}</span>
        </button>
      </form>

      <div className="divide-y divide-white/6 rounded-2xl border border-white/8 bg-[#101727]/60">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="flex items-center justify-between gap-3 px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F5F7FF]">
                {cert.title}
              </p>
              <p className="truncate text-xs text-[#A1A9BA]">
                {cert.issuer} · {cert.date}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => startEdit(cert.id)}
                aria-label={`Edit ${cert.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              {confirmDeleteId === cert.id ? (
                <button
                  type="button"
                  onClick={() => {
                    deleteCertificate(cert.id);
                    setConfirmDeleteId(null);
                    onToast('Sertifikat dihapus & CV diperbarui');
                  }}
                  className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-300"
                >
                  Hapus
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(cert.id)}
                  aria-label={`Hapus ${cert.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] hover:border-rose-400/50 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactsManager({ onToast }: { onToast: (msg: string) => void }) {
  const { contacts, updateContact } = usePortfolio();

  const handleSaveContact = (
    event: FormEvent<HTMLFormElement>,
    id: (typeof contacts)[number]['id']
  ) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const value = String(formData.get('value') ?? '').trim();
    const href = String(formData.get('href') ?? '').trim();
    if (!value) return;
    updateContact(id, { value, href: href || '#' });
    playSoftSwingTick(0);
    onToast('Kontak diperbarui & tersinkron ke CV');
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-[#A1A9BA]">
        Setiap perubahan kontak di sini otomatis memperbarui bagian Contact web dan header CV.
      </p>
      {contacts.map((item) => (
        <form
          key={`${item.id}-${item.value}-${item.href}`}
          onSubmit={(e) => handleSaveContact(e, item.id)}
          className="space-y-2 rounded-2xl border border-white/10 bg-[#151D30]/70 p-3.5"
        >
          <p className="text-xs font-semibold text-[#00C2FF]">{item.label}</p>
          <input
            name="value"
            type="text"
            defaultValue={item.value}
            placeholder="Teks tampilan"
            className={INPUT_CLASS}
          />
          <input
            name="href"
            type="text"
            defaultValue={item.href}
            placeholder="Link (mailto:, https://...)"
            className={INPUT_CLASS}
          />
          <button
            type="submit"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#4263FF]/85 px-4 text-xs font-semibold text-[#F5F7FF] hover:bg-[#4263FF]"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Simpan {item.label}</span>
          </button>
        </form>
      ))}
    </div>
  );
}
