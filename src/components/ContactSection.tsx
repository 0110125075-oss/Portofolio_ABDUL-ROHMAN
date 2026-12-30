import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { ContactInfoItem } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { AnimatedSectionHeading } from './AnimatedHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function ContactIcon({ id }: { id: ContactInfoItem['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" />;
    case 'github':
      return <Github className="h-4 w-4" />;
  }
}

/**
 * Cleanly isolated submission handler.
 * Replace the simulated delay below with a POST request to your backend API,
 * Formspree endpoint, or EmailJS service when ready for production.
 */
async function submitContactMessage(payload: FormState): Promise<{ ok: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (!payload.email) return { ok: false };
  return { ok: true };
}

export function ContactSection() {
  const { contacts } = usePortfolio();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Subjek pesan minimal 3 karakter.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Pesan minimal 10 karakter agar konteksnya jelas.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitContactMessage(form);
      if (result.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitError('Gagal mengirim pesan. Silakan coba kembali.');
      }
    } catch {
      setSubmitError('Terjadi kendala saat mengirim pesan. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (item: ContactInfoItem) => {
    try {
      const textToCopy =
        item.id === 'linkedin' || item.id === 'github' ? item.href : item.value;
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip border-t border-white/6 bg-[#101727]/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Headline + editable contact directory */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <AnimatedSectionHeading
              id="contact-heading"
              kicker="Get In Touch"
              title="Let's Create Something Meaningful."
              accentWord="Meaningful"
            />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A9BA] sm:text-[15px]">
              Have an interesting idea, project, or opportunity? Let&apos;s connect and make something great together.
            </p>

            {/* Contact directory */}
            <div className="mt-10 divide-y divide-white/8 border-t border-b border-white/8">
              {contacts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080B14] text-[#00C2FF] transition-colors group-hover:border-[#00C2FF]/50">
                      <ContactIcon id={item.id} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-[#A1A9BA]">{item.label}</p>
                      <p className="truncate text-sm font-medium text-[#F5F7FF] transition-colors group-hover:text-[#00C2FF]">
                        {item.value}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    aria-label={`Salin ${item.label}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A1A9BA] transition-colors hover:border-[#00C2FF]/50 hover:text-[#F5F7FF]"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-4 w-4 text-[#00C2FF]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: Validated contact form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/8 bg-[#151D30]/80 p-7 backdrop-blur-md sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00C2FF]/35 bg-[#00C2FF]/12 text-[#00C2FF]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F5F7FF]">
                    Pesan Siap Terkirim
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-[#A1A9BA]">
                    Terima kasih telah menghubungi. Validasi formulir berjalan dengan baik dan struktur pengiriman siap dihubungkan ke layanan email atau backend API Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-6 text-sm font-semibold text-[#F5F7FF] transition-colors hover:border-[#00C2FF]/50"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium text-[#DCE4FF]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Nama lengkap Anda"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl border bg-[#080B14]/75 px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none ${
                          errors.name ? 'border-rose-400/70' : 'border-white/10'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium text-[#DCE4FF]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email)
                            setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="nama@email.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl border bg-[#080B14]/75 px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none ${
                          errors.email ? 'border-rose-400/70' : 'border-white/10'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-medium text-[#DCE4FF]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, subject: e.target.value }));
                        if (errors.subject)
                          setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      placeholder="Kolaborasi proyek, diskusi, atau peluang"
                      aria-invalid={Boolean(errors.subject)}
                      className={`w-full rounded-xl border bg-[#080B14]/75 px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none ${
                        errors.subject ? 'border-rose-400/70' : 'border-white/10'
                      }`}
                    />
                    {errors.subject && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium text-[#DCE4FF]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message)
                          setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Ceritakan singkat tentang ide atau kebutuhan Anda..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full resize-y rounded-xl border bg-[#080B14]/75 px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#A1A9BA]/55 transition-colors focus:border-[#00C2FF] focus:outline-none ${
                        errors.message ? 'border-rose-400/70' : 'border-white/10'
                      }`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p role="alert" className="text-xs text-rose-400">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#4263FF] px-8 text-sm font-semibold text-[#F5F7FF] shadow-[0_8px_32px_rgba(66,99,255,0.3)] transition-all duration-200 hover:bg-[#5271FF] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
