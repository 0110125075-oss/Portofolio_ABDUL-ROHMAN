import { motion } from 'framer-motion';
import { Cpu, Sparkles, TrendingUp } from 'lucide-react';
import { DRIVES, DriveItem } from '../data/portfolio';
import { AnimatedSectionHeading } from './AnimatedHeading';

function DriveIcon({ icon }: { icon: DriveItem['icon'] }) {
  switch (icon) {
    case 'cpu':
      return <Cpu className="h-6 w-6" />;
    case 'trending':
      return <TrendingUp className="h-6 w-6" />;
    case 'sparkles':
      return <Sparkles className="h-6 w-6" />;
  }
}

function DriveBackdrop({ accent }: { accent: DriveItem['accent'] }) {
  if (accent === 'cobalt') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-full opacity-45 transition-opacity duration-500 group-hover:opacity-70"
      >
        <defs>
          <linearGradient id="driveCobalt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4263FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#080B14" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="255" cy="145" r="88" stroke="#4263FF" strokeOpacity="0.32" />
        <circle cx="255" cy="145" r="56" stroke="#00C2FF" strokeOpacity="0.28" />
        <circle cx="255" cy="145" r="24" fill="url(#driveCobalt)" />
        <line x1="120" y1="145" x2="320" y2="145" stroke="rgba(255,255,255,0.08)" />
        <line x1="255" y1="30" x2="255" y2="180" stroke="rgba(255,255,255,0.08)" />
      </svg>
    );
  }

  if (accent === 'cyan') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-44 w-full opacity-45 transition-opacity duration-500 group-hover:opacity-70"
      >
        <path
          d="M20 165 C 85 155, 115 110, 175 102 C 225 96, 260 45, 315 28"
          stroke="#00C2FF"
          strokeOpacity="0.4"
          strokeWidth="1.25"
        />
        <path
          d="M20 175 C 95 162, 130 124, 185 116 C 235 108, 265 65, 315 52"
          stroke="#4263FF"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <rect x="205" y="128" width="20" height="52" stroke="rgba(255,255,255,0.07)" />
        <rect x="235" y="102" width="20" height="78" stroke="rgba(0,194,255,0.18)" />
        <rect x="265" y="72" width="20" height="108" stroke="rgba(66,99,255,0.22)" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 180"
      fill="none"
      className="pointer-events-none absolute right-0 bottom-0 h-44 w-full opacity-45 transition-opacity duration-500 group-hover:opacity-70"
    >
      <polygon
        points="240,42 300,115 240,162 180,115"
        stroke="#4263FF"
        strokeOpacity="0.35"
        strokeWidth="1.1"
      />
      <polygon
        points="212,68 272,115 212,158 152,115"
        stroke="#00C2FF"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <path d="M120 180 L240 42" stroke="rgba(255,255,255,0.07)" />
    </svg>
  );
}

export function DrivesSection() {
  return (
    <section
      aria-labelledby="drives-heading"
      className="relative overflow-x-clip py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <AnimatedSectionHeading
            id="drives-heading"
            kicker="Personal Highlights"
            title="What Drives Me."
            accentWord="Drives"
          />
          <p className="max-w-sm text-sm leading-relaxed text-[#A1A9BA]">
            Tiga pilar utama yang membentuk cara saya belajar, merancang, dan membangun solusi.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DRIVES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-br from-[#151D30] to-[#0D1322] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#4263FF]/45 hover:shadow-[0_20px_60px_rgba(66,99,255,0.14)]"
            >
              <DriveBackdrop accent={item.accent} />

              <div className="relative z-10 flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#080B14]/70 transition-colors duration-300 ${
                    item.accent === 'cyan'
                      ? 'text-[#00C2FF] group-hover:border-[#00C2FF]/40'
                      : 'text-[#4263FF] group-hover:border-[#4263FF]/50 group-hover:text-[#00C2FF]'
                  }`}
                >
                  <DriveIcon icon={item.icon} />
                </div>
                <span className="font-mono text-xs tabular-nums text-[#A1A9BA]">
                  {item.index}
                </span>
              </div>

              <div className="relative z-10 mt-14">
                <p className="text-xs font-medium text-[#00C2FF]">{item.subtitle}</p>
                <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#F5F7FF]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A9BA]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
