import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  darkSurface?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkSurface = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 px-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-light-primary-container to-light-primary text-light-on-primary-container'
            : 'bg-gradient-to-br from-accent-soft to-light-surface-container text-on-accent-soft'
        } ${className}`}
      >
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-md border ${
            darkSurface
              ? 'border-accent/60 bg-light-primary/60 text-light-inverse-primary'
              : 'border-light-outline-variant bg-light-surface-container-lowest text-accent'
          }`}
        >
          <Building2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="max-w-xs text-sm font-medium leading-snug">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
