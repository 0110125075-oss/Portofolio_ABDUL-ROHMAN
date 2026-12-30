import { ChangeEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Camera, Eye, EyeOff, RotateCcw, Shield } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SafeImage } from './SafeImage';

const PORTRAIT_STORAGE_KEY = 'ar_portfolio_custom_portrait';
const MASK_STORAGE_KEY = 'ar_portfolio_custom_mask';

/**
 * Built-in Miles Morales inspired black & crimson stealth mask poster layer.
 * Used as the default front identity before the cursor reveals the real photo.
 * Users can also upload their own exact mask image via the "Masker" button.
 */
function MilesMoralesMaskArtwork() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#07080F]">
      {/* Deep Spider-Verse red & electric blue radial atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(229,31,58,0.28)_0%,rgba(12,15,28,0.92)_58%,#06080F_100%)]" />
      <div className="absolute -top-12 -right-12 h-56 w-56 rounded-full bg-[#00C2FF]/18 blur-[72px]" />
      <div className="absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-[#FF1E3C]/22 blur-[76px]" />

      {/* Subtle halftone dot matrix texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.65) 0.75px, transparent 0.75px)',
          backgroundSize: '10px 10px',
          maskImage:
            'radial-gradient(circle at 50% 42%, black 15%, transparent 82%)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 42%, black 15%, transparent 82%)',
        }}
      />

      {/* Crisp geometric black & crimson stealth suit + mask SVG */}
      <svg
        viewBox="0 0 400 534"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-label="Masked black and crimson hero identity illustration"
        role="img"
      >
        <defs>
          <linearGradient id="suitBase" x1="200" y1="260" x2="200" y2="534" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#141622" />
            <stop offset="55%" stopColor="#0A0B12" />
            <stop offset="100%" stopColor="#05060A" />
          </linearGradient>

          <linearGradient id="headMask" x1="200" y1="78" x2="200" y2="305" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A1C2A" />
            <stop offset="48%" stopColor="#0D0F18" />
            <stop offset="100%" stopColor="#06070C" />
          </linearGradient>

          <linearGradient id="shoulderCrimson" x1="80" y1="300" x2="320" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF1F3D" />
            <stop offset="50%" stopColor="#C8102E" />
            <stop offset="100%" stopColor="#690818" />
          </linearGradient>

          <linearGradient id="emblemGlow" x1="200" y1="372" x2="200" y2="495" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF334E" />
            <stop offset="100%" stopColor="#B80D27" />
          </linearGradient>

          <filter id="whiteEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="crimsonGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="headClip">
            <path d="M200 84 C 146 84, 114 128, 116 184 C 118 228, 144 274, 178 294 C 192 302, 208 302, 222 294 C 256 274, 282 228, 284 184 C 286 128, 254 84, 200 84 Z" />
          </clipPath>

          <clipPath id="torsoClip">
            <path d="M52 534 C 54 432, 72 356, 134 326 L 168 308 L 232 308 L 266 326 C 328 356, 346 432, 348 534 Z" />
          </clipPath>
        </defs>

        {/* Subtle dual chromatic silhouette aura (Spider-Verse signature) */}
        <path
          d="M196 82 C 142 82, 110 126, 112 182 C 114 226, 140 272, 174 292 L 164 306 L 130 324 C 68 354, 50 430, 48 534 L 344 534 C 342 430, 324 354, 262 324 L 228 306 L 218 292 C 252 272, 278 226, 280 182 C 282 126, 250 82, 196 82 Z"
          fill="none"
          stroke="#FF1E3C"
          strokeOpacity="0.48"
          strokeWidth="2.2"
          transform="translate(-4, 0)"
        />
        <path
          d="M204 82 C 150 82, 118 126, 120 182 C 122 226, 148 272, 182 292 L 172 306 L 138 324 C 76 354, 58 430, 56 534 L 352 534 C 350 430, 332 354, 270 324 L 236 306 L 226 292 C 260 272, 286 226, 288 182 C 290 126, 258 82, 204 82 Z"
          fill="none"
          stroke="#00C2FF"
          strokeOpacity="0.38"
          strokeWidth="1.8"
          transform="translate(4, 0)"
        />

        {/* Neck */}
        <path
          d="M168 264 L 232 264 L 240 326 L 160 326 Z"
          fill="#090A10"
        />

        {/* Torso & shoulders */}
        <path
          d="M52 534 C 54 432, 72 356, 134 326 L 168 308 L 232 308 L 266 326 C 328 356, 346 432, 348 534 Z"
          fill="url(#suitBase)"
          stroke="rgba(255,30,60,0.35)"
          strokeWidth="1.2"
        />

        {/* Crimson shoulder V-panels */}
        <g clipPath="url(#torsoClip)">
          <path
            d="M166 308 L 116 334 L 96 420 L 146 392 L 200 358 L 254 392 L 304 420 L 284 334 L 234 308 L 200 330 Z"
            fill="url(#shoulderCrimson)"
            fillOpacity="0.88"
          />
          {/* Dark inner chest cutout */}
          <path
            d="M200 344 L 142 384 L 116 534 L 284 534 L 258 384 Z"
            fill="#090B12"
            stroke="rgba(255,34,64,0.45)"
            strokeWidth="1.5"
          />
          {/* Subtle diagonal crimson arm accents */}
          <path
            d="M116 334 L 68 534"
            stroke="#FF1E3C"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          <path
            d="M284 334 L 332 534"
            stroke="#FF1E3C"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />

          {/* Glowing stylized crimson spider emblem */}
          <g filter="url(#crimsonGlow)">
            {/* Center body */}
            <path
              d="M200 398 C 194 404, 192 414, 200 420 C 208 414, 206 404, 200 398 Z"
              fill="url(#emblemGlow)"
            />
            <path
              d="M200 422 C 188 430, 186 456, 200 478 C 214 456, 212 430, 200 422 Z"
              fill="url(#emblemGlow)"
            />
            {/* Upper legs */}
            <path
              d="M194 414 L 170 392 L 154 412 L 159 415 L 171 400 L 191 420 Z"
              fill="#FF2442"
            />
            <path
              d="M206 414 L 230 392 L 246 412 L 241 415 L 229 400 L 209 420 Z"
              fill="#FF2442"
            />
            {/* Second upper legs */}
            <path
              d="M192 424 L 158 416 L 140 446 L 146 448 L 162 424 L 190 430 Z"
              fill="#FF2442"
            />
            <path
              d="M208 424 L 242 416 L 260 446 L 254 448 L 238 424 L 210 430 Z"
              fill="#FF2442"
            />
            {/* Lower sweeping legs */}
            <path
              d="M191 434 L 160 448 L 148 492 L 154 493 L 166 454 L 192 440 Z"
              fill="#E51C39"
            />
            <path
              d="M209 434 L 240 448 L 252 492 L 246 493 L 234 454 L 208 440 Z"
              fill="#E51C39"
            />
            {/* Lowest inner legs */}
            <path
              d="M193 444 L 174 468 L 172 508 L 177 508 L 180 472 L 195 450 Z"
              fill="#CC1430"
            />
            <path
              d="M207 444 L 226 468 L 228 508 L 223 508 L 220 472 L 205 450 Z"
              fill="#CC1430"
            />
          </g>
        </g>

        {/* Mask head base */}
        <path
          d="M200 84 C 146 84, 114 128, 116 184 C 118 228, 144 274, 178 294 C 192 302, 208 302, 222 294 C 256 274, 282 228, 284 184 C 286 128, 254 84, 200 84 Z"
          fill="url(#headMask)"
        />

        {/* Intricate crimson radial web lines clipped strictly inside mask */}
        <g clipPath="url(#headClip)" stroke="#E51B39" strokeWidth="1.25" strokeOpacity="0.82">
          {/* Vertical / radial spokes from nose bridge (200, 196) */}
          <line x1="200" y1="84" x2="200" y2="306" />
          <line x1="200" y1="196" x2="152" y2="86" />
          <line x1="200" y1="196" x2="248" y2="86" />
          <line x1="200" y1="196" x2="114" y2="128" />
          <line x1="200" y1="196" x2="286" y2="128" />
          <line x1="200" y1="196" x2="108" y2="188" />
          <line x1="200" y1="196" x2="292" y2="188" />
          <line x1="200" y1="196" x2="124" y2="254" />
          <line x1="200" y1="196" x2="276" y2="254" />
          <line x1="200" y1="196" x2="162" y2="298" />
          <line x1="200" y1="196" x2="238" y2="298" />

          {/* Concentric curved web rings */}
          <ellipse cx="200" cy="196" rx="34" ry="42" fill="none" strokeOpacity="0.72" />
          <ellipse cx="200" cy="196" rx="58" ry="70" fill="none" strokeOpacity="0.68" />
          <ellipse cx="200" cy="196" rx="82" ry="96" fill="none" strokeOpacity="0.6" />
          <ellipse cx="200" cy="196" rx="108" ry="122" fill="none" strokeOpacity="0.48" />
        </g>

        {/* Subtle matte shading overlay over mask edges for 3D depth */}
        <path
          d="M200 84 C 146 84, 114 128, 116 184 C 118 228, 144 274, 178 294 C 192 302, 208 302, 222 294 C 256 274, 282 228, 284 184 C 286 128, 254 84, 200 84 Z"
          fill="none"
          stroke="rgba(255,34,64,0.32)"
          strokeWidth="1.5"
        />

        {/* Expressive Miles Morales angular eye frames */}
        {/* Left Eye Outer Rim */}
        <path
          d="M128 164 C 150 156, 178 168, 191 190 C 176 202, 152 206, 134 192 C 126 186, 124 174, 128 164 Z"
          fill="#06070B"
          stroke="#E51C39"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Left Eye Glowing White Lens */}
        <path
          d="M135 169 C 152 164, 173 173, 183 189 C 170 197, 152 199, 139 189 C 134 184, 133 176, 135 169 Z"
          fill="#F7F9FF"
          filter="url(#whiteEyeGlow)"
        />
        {/* Left Eye subtle lens sheen */}
        <path
          d="M141 174 C 154 170, 168 175, 176 185"
          stroke="#00C2FF"
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Right Eye Outer Rim */}
        <path
          d="M272 164 C 250 156, 222 168, 209 190 C 224 202, 248 206, 266 192 C 274 186, 276 174, 272 164 Z"
          fill="#06070B"
          stroke="#E51C39"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Right Eye Glowing White Lens */}
        <path
          d="M265 169 C 248 164, 227 173, 217 189 C 230 197, 248 199, 261 189 C 266 184, 267 176, 265 169 Z"
          fill="#F7F9FF"
          filter="url(#whiteEyeGlow)"
        />
        {/* Right Eye subtle lens sheen */}
        <path
          d="M259 174 C 246 170, 232 175, 224 185"
          stroke="#00C2FF"
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Subtle comic corner light streaks */}
        <line x1="30" y1="68" x2="92" y2="112" stroke="#FF1E3C" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="370" y1="88" x2="312" y2="130" stroke="#00C2FF" strokeOpacity="0.28" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function IdentityRevealCard() {
  const { profile, isEditorUnlocked, openEditor } = usePortfolio();
  const cardRef = useRef<HTMLDivElement>(null);
  const portraitInputRef = useRef<HTMLInputElement>(null);
  const maskInputRef = useRef<HTMLInputElement>(null);
  const prefersReduced = useReducedMotion();

  const [portraitSrc, setPortraitSrc] = useState<string>(profile.defaultPortrait);
  const [customMaskSrc, setCustomMaskSrc] = useState<string | null>(null);
  const [isCustomPortrait, setIsCustomPortrait] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [fullReveal, setFullReveal] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Cursor spotlight coordinates & spring physics
  const pointerX = useMotionValue(200);
  const pointerY = useMotionValue(210);
  const smoothX = useSpring(pointerX, { damping: 26, stiffness: 280, mass: 0.4 });
  const smoothY = useSpring(pointerY, { damping: 26, stiffness: 280, mass: 0.4 });

  // Spotlight radius smoothly expands when hovering or unlocking full reveal
  const rawRadius = useMotionValue(0);
  const smoothRadius = useSpring(rawRadius, { damping: 28, stiffness: 220 });

  // Subtle 3D magnetic card tilt
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { damping: 24, stiffness: 240 });
  const rotateY = useSpring(rawRotateY, { damping: 24, stiffness: 240 });

  // Dynamic radial reveal mask exposing Abdul Rohman's photo underneath
  const revealMask = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${smoothX}px ${smoothY}px, #000 0%, #000 66%, transparent 100%)`;
  const lensLeft = useMotionTemplate`${smoothX}px`;
  const lensTop = useMotionTemplate`${smoothY}px`;

  const prevDefaultPortraitRef = useRef<string>(profile.defaultPortrait);

  useEffect(() => {
    if (prevDefaultPortraitRef.current !== profile.defaultPortrait) {
      prevDefaultPortraitRef.current = profile.defaultPortrait;
      setPortraitSrc(profile.defaultPortrait);
      setIsCustomPortrait(false);
      try {
        localStorage.removeItem(PORTRAIT_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  }, [profile.defaultPortrait]);

  useEffect(() => {
    try {
      const savedPortrait = localStorage.getItem(PORTRAIT_STORAGE_KEY);
      if (savedPortrait) {
        setPortraitSrc(savedPortrait);
        setIsCustomPortrait(true);
      }
      const savedMask = localStorage.getItem(MASK_STORAGE_KEY);
      if (savedMask) {
        setCustomMaskSrc(savedMask);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (fullReveal) {
      rawRadius.set(760);
    } else if (isHovered) {
      rawRadius.set(112);
    } else {
      rawRadius.set(0);
    }
  }, [fullReveal, isHovered, rawRadius]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerX.set(x);
    pointerY.set(y);

    if (!prefersReduced) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      rawRotateY.set(normX * 7);
      rawRotateX.set(-normY * 6);
    }
  };

  const handleMouseEnter = (event: MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    handleMouseMove(event);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const readImageUpload = (
    event: ChangeEvent<HTMLInputElement>,
    onLoad: (dataUrl: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Ukuran maksimal gambar adalah 4 MB.');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoad(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePortraitChange = (event: ChangeEvent<HTMLInputElement>) => {
    readImageUpload(event, (dataUrl) => {
      setPortraitSrc(dataUrl);
      setIsCustomPortrait(true);
      setFullReveal(true);
      try {
        localStorage.setItem(PORTRAIT_STORAGE_KEY, dataUrl);
      } catch {
        // Keep in-memory preview
      }
    });
  };

  const handleMaskChange = (event: ChangeEvent<HTMLInputElement>) => {
    readImageUpload(event, (dataUrl) => {
      setCustomMaskSrc(dataUrl);
      setFullReveal(false);
      try {
        localStorage.setItem(MASK_STORAGE_KEY, dataUrl);
      } catch {
        // Keep in-memory preview
      }
    });
  };

  const handleResetAll = () => {
    setPortraitSrc(profile.defaultPortrait);
    setIsCustomPortrait(false);
    setCustomMaskSrc(null);
    setFullReveal(false);
    setUploadError(null);
    if (portraitInputRef.current) portraitInputRef.current.value = '';
    if (maskInputRef.current) maskInputRef.current.value = '';
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
      localStorage.removeItem(MASK_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[400px] lg:h-full lg:max-w-none" style={{ perspective: '1100px' }}>
      {/* Subtle floating geometric frame accents */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-3 -right-3 hidden h-28 w-28 rounded-tr-3xl border-t border-r border-[#00C2FF]/35 sm:block"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-3 -left-3 hidden h-24 w-24 rounded-bl-3xl border-b border-l border-[#FF1E3C]/45 sm:block"
      />

      {/* Ambient crimson/cobalt backglow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[28px] bg-gradient-to-tr from-[#FF1E3C]/22 via-[#4263FF]/18 to-[#00C2FF]/20 blur-2xl"
      />

      {/* Floating interactive 3D ID Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#080B14] shadow-[0_28px_90px_rgba(0,0,0,0.7)] lg:aspect-auto lg:h-full lg:min-h-[480px]"
      >
        {/* Top subtle ID card lanyard punch slot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-1/2 z-30 flex h-2.5 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/85 shadow-inner"
        >
          <span className="h-1 w-8 rounded-full bg-white/10" />
        </div>

        {/* Layer 1 (Base / Default): Spider-Man Miles Morales Identity */}
        <div className="absolute inset-0 z-10">
          {customMaskSrc ? (
            <SafeImage
              src={customMaskSrc}
              alt="Custom masked identity portrait"
              loading="eager"
              fallbackLabel="Masked Identity"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <MilesMoralesMaskArtwork />
          )}
        </div>

        {/* Layer 2 (Cursor Reveal): User's real face underneath */}
        <motion.div
          style={{
            WebkitMaskImage: revealMask,
            maskImage: revealMask,
          }}
          className="pointer-events-none absolute inset-0 z-20 will-change-[mask-image]"
        >
          <SafeImage
            src={portraitSrc}
            alt={profile.portraitAlt}
            loading="eager"
            fallbackLabel={`Tambahkan foto personal ${profile.name}`}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#4263FF]/10 via-transparent to-[#00C2FF]/10" />
        </motion.div>

        {/* Cursor-following glowing reveal lens ring */}
        <motion.div
          aria-hidden="true"
          style={{
            left: lensLeft,
            top: lensTop,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: isHovered && !fullReveal ? 1 : 0,
            scale: isHovered && !fullReveal ? 1 : 0.7,
          }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute z-30 h-[224px] w-[224px] rounded-full border border-[#00C2FF]/75 shadow-[0_0_28px_rgba(0,194,255,0.38),inset_0_0_18px_rgba(255,30,60,0.32)]"
        />

        {/* Measured bottom gradient scrim for legible controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-36 bg-gradient-to-t from-[#080B14]/95 via-[#080B14]/65 to-transparent" />

        {/* Quiet top-right interaction hint */}
        <div className="pointer-events-none absolute top-4 right-4 z-30 hidden sm:block">
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#F5F7FF]/70 uppercase">
            {fullReveal ? 'Identity Revealed' : isHovered ? 'Reveal Active' : 'Hover to Reveal'}
          </span>
        </div>

        {/* Bottom ID info & photo controls */}
        <div className="absolute right-4 bottom-4 left-4 z-40 flex flex-col gap-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display text-sm font-semibold text-[#F5F7FF]">
                {profile.name}
              </p>
              <p className="text-xs text-[#A1A9BA]">
                {fullReveal
                  ? isCustomPortrait
                    ? 'Foto personal aktif'
                    : 'Wajah terbuka penuh'
                  : 'Arahkan kursor untuk lihat wajah'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFullReveal((prev) => !prev)}
              aria-label={
                fullReveal
                  ? 'Kembalikan ke tampilan topeng'
                  : 'Tampilkan wajah penuh'
              }
              title={
                fullReveal ? 'Tampilkan mode topeng' : 'Buka wajah penuh'
              }
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#080B14]/82 text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF]/60 hover:text-[#00C2FF]"
            >
              {fullReveal ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {isEditorUnlocked && (
            <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-2.5">
              <label
                htmlFor="hero-photo-upload"
                className="inline-flex min-h-[34px] cursor-pointer shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/18 bg-[#080B14]/85 px-3 text-xs font-medium text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#00C2FF]/60 hover:bg-[#101727]"
              >
                <Camera className="h-3.5 w-3.5 text-[#00C2FF]" />
                <span>Ganti Foto</span>
              </label>
              <input
                ref={portraitInputRef}
                id="hero-photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePortraitChange}
                className="sr-only"
              />

              <label
                htmlFor="hero-mask-upload"
                className="inline-flex min-h-[34px] cursor-pointer shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/14 bg-[#080B14]/75 px-3 text-xs font-medium text-[#A1A9BA] backdrop-blur-md transition-colors hover:border-[#FF1E3C]/60 hover:text-[#F5F7FF]"
              >
                <Shield className="h-3.5 w-3.5 text-[#FF334E]" />
                <span>Masker</span>
              </label>
              <input
                ref={maskInputRef}
                id="hero-mask-upload"
                type="file"
                accept="image/*"
                onChange={handleMaskChange}
                className="sr-only"
              />

              {(isCustomPortrait || customMaskSrc) && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  aria-label="Reset foto dan masker ke default"
                  title="Reset default"
                  className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-[#080B14]/80 text-[#A1A9BA] transition-colors hover:border-white/30 hover:text-[#F5F7FF]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
          {!isEditorUnlocked && (
            <div className="flex items-center border-t border-white/10 pt-2">
              <button
                type="button"
                onClick={() => openEditor('profile')}
                className="text-[11px] font-medium text-[#A1A9BA] transition-colors hover:text-[#00C2FF]"
              >
                Buka PIN untuk ganti foto
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {uploadError && (
        <p role="alert" className="mt-2 text-center text-xs text-rose-400">
          {uploadError}
        </p>
      )}
    </div>
  );
}
