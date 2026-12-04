import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Orchid Dental Care',
  fallbackSubtitle = 'Lagos Clinical Studio',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#fbf6f8] via-[#f5ecf0] to-[#eedce5] border border-[#e3d4dc] text-center p-6 ${className}`}
      >
        <div className="w-10 h-10 rounded-lg bg-[#7a1c4b]/10 text-[#7a1c4b] flex items-center justify-center mb-3">
          <Sparkles className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-[#1f0f18]">{fallbackTitle}</p>
        <p className="text-xs text-[#6e5d66] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
