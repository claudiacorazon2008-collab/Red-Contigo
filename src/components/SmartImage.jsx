import { useEffect, useState } from 'react';
import { resolveMediaSrc } from '../cms/cmsStore';

export function RedContigoLogoSvg({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="21" cy="18" r="6" fill="#1E3A5F" />
      <path
        d="M12 46C12 34.5 18 27 27 27C30.5 27 33 29 34 32"
        stroke="#1E3A5F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M14 35C18 39 24 41 32 39"
        stroke="#1E3A5F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="43" cy="18" r="6" fill="#2A7B6F" />
      <path
        d="M52 46C52 34.5 46 27 37 27C33.5 27 31 29 30 32"
        stroke="#2A7B6F"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M50 35C46 39 40 41 32 39"
        stroke="#2A7B6F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M32 33.5C32 33.5 26 29.4 26 25.3C26 23.2 27.6 21.6 29.6 21.6C30.9 21.6 31.6 22.3 32 23.1C32.4 22.3 33.1 21.6 34.4 21.6C36.4 21.6 38 23.2 38 25.3C38 29.4 32 33.5 32 33.5Z"
        fill="#2A7B6F"
        stroke="#1E3A5F"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function SmartImage({
  src,
  alt,
  mediaMap,
  className = '',
  fallbackTitle,
  fallbackIcon = 'ph-image',
  isLogo = false,
  hideOnError = false,
  style,
}) {
  const resolvedSrc = resolveMediaSrc(src, mediaMap);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || hasError) {
    if (hideOnError) {
      return null;
    }
    if (isLogo) {
      return <RedContigoLogoSvg className={className} />;
    }
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-arenaDark via-salviaLight/70 to-arenaDark text-pizarra p-6 text-center border border-[#E5E7EB] ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <i className={`ph ${fallbackIcon} text-3xl text-salvia mb-2`} />
        <span className="text-sm font-semibold text-pizarra">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-grisMedio mt-1">
          Recurso: {src}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => setHasError(true)}
    />
  );
}
