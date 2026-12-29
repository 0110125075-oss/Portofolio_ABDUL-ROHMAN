import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#101727] via-[#151D30] to-[#080B14] text-[#A1A9BA] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#080B14]/60">
          <ImageOff className="h-5 w-5 text-[#4263FF]" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="max-w-[200px] text-center text-xs text-[#A1A9BA]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
