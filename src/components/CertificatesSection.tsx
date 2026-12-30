import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Trophy,
  X,
} from 'lucide-react';
import { CertificateItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';
import { SafeImage } from './SafeImage';

type CertFilter = 'all' | CertificateItem['category'];

const FILTER_OPTIONS: { key: CertFilter; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'award', label: 'Award' },
  { key: 'leadership', label: 'Leadership' },
  { key: 'event', label: 'Event' },
  { key: 'volunteer', label: 'Volunteer' },
  { key: 'training', label: 'Training' },
];

export function CertificatesSection() {
  const { certificates } = usePortfolio();
  const [filter, setFilter] = useState<CertFilter>('all');
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  const visibleCertificates =
    filter === 'all'
      ? certificates
      : certificates.filter((c) => c.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative overflow-x-clip border-t border-white/6 bg-[#0B101E]/45 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <AnimatedSectionHeading
            id="certificates-heading"
            kicker="Credentials & Honors"
            title="Certificates & Awards."
            accentWord="Awards"
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A9BA] lg:text-right">
            Kumpulan sertifikat asli penghargaan, kepemimpinan, kepanitiaan, pengabdian masyarakat, dan pelatihan. Klik kartu untuk melihat ukuran penuh.
          </p>
        </div>

        {/* Interactive category filters */}
        <div
          role="tablist"
          aria-label="Filter kategori sertifikat"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.key;
            const count =
              opt.key === 'all'
                ? certificates.length
                : certificates.filter((c) => c.category === opt.key).length;

            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(opt.key)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#4263FF] text-[#F5F7FF] shadow-[0_0_20px_rgba(66,99,255,0.28)]'
                    : 'border border-white/10 bg-[#151D30]/65 text-[#A1A9BA] hover:border-white/25 hover:text-[#F5F7FF]'
                }`}
              >
                <span>{opt.label}</span>
                <span className="font-mono text-[10px] opacity-75 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate gallery grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCertificates.map((cert, idx) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelected(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(cert);
                  }
                }}
                aria-label={`Lihat sertifikat ${cert.title}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#151D30]/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00C2FF]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.48)] focus-visible:outline-2 focus-visible:outline-[#00C2FF]"
              >
                {/* Certificate crisp preview image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1424]">
                  <SafeImage
                    src={cert.previewImage}
                    alt={`Sertifikat ${cert.title}`}
                    fallbackLabel={cert.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/75 via-transparent to-[#080B14]/15 opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

                  {/* Hover view prompt */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#080B14]/82 px-4 py-2 text-xs font-semibold text-[#F5F7FF] backdrop-blur-md">
                      <Eye className="h-3.5 w-3.5 text-[#00C2FF]" />
                      <span>Lihat Detail</span>
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A9BA]">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          cert.category === 'award'
                            ? 'text-[#F6C85F]'
                            : 'text-[#00C2FF]'
                        }`}
                      >
                        {cert.category === 'award' ? (
                          <Trophy className="h-3.5 w-3.5" />
                        ) : (
                          <Award className="h-3.5 w-3.5" />
                        )}
                        {cert.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="truncate font-mono text-[11px] tabular-nums">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-display mt-2.5 text-lg font-bold leading-snug tracking-tight text-[#F5F7FF] transition-colors group-hover:text-[#00C2FF]">
                      {cert.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A9BA]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-3.5 text-xs text-[#DCE4FF]/80">
                    <span className="truncate">{cert.roleOrNote}</span>
                    {cert.fileType === 'pdf' && (
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[#00C2FF] uppercase">
                        <FileText className="h-3 w-3" />
                        PDF
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#04060B]/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-cert-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/14 bg-[#101727] shadow-[0_32px_110px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup tampilan sertifikat"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#080B14]/85 text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF] hover:text-[#00C2FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="bg-[#080B14] p-3 sm:p-5">
                <SafeImage
                  src={selected.previewImage}
                  alt={`Preview penuh sertifikat ${selected.title}`}
                  fallbackLabel={selected.title}
                  className="mx-auto max-h-[65vh] w-auto rounded-2xl object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-center sm:p-7">
                <div className="min-w-0">
                  <p className="text-xs text-[#00C2FF]">
                    {selected.categoryLabel} · {selected.date}
                  </p>
                  <h3
                    id="modal-cert-title"
                    className="font-display mt-1 text-xl font-bold text-[#F5F7FF] sm:text-2xl"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A9BA]">
                    {selected.issuer}
                    {selected.certificateNumber
                      ? ` · No. ${selected.certificateNumber}`
                      : ''}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <a
                    href={selected.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full border border-white/18 bg-white/[0.04] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Buka File</span>
                  </a>
                  <a
                    href={selected.fileUrl}
                    download
                    className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[#4263FF] px-5 text-xs font-semibold text-[#F5F7FF] transition-colors hover:bg-[#5271FF]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
