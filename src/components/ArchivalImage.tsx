import { useState } from 'react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ArchivalImage({ src, alt, title, className = '' }: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#EAE2D3] to-[#DED3C0] p-6 text-center text-[#57534E] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#78350F]/70"
        >
          <path
            d="M20 7C16.5 12.5 16 18 20 23C24 18 23.5 12.5 20 7Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M20 23C14 21 10 17 9 11.5C13.5 12 17.5 15.5 20 23Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M20 23C26 21 30 17 31 11.5C26.5 12 22.5 15.5 20 23Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8 27C13 28.5 27 28.5 32 27"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        {title && (
          <p className="font-serif text-base font-medium text-[#292524]">{title}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
