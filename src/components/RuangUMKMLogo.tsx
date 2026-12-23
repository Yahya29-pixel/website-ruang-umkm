import React from 'react';
import { BRAND } from '../data/content';

interface RuangUMKMLogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

/**
 * Identitas logo Ruang UMKM.
 * Jika `BRAND.officialLogoUrl` diisi (mis. file PNG/SVG transparan resmi),
 * komponen otomatis merender file logo asli tanpa distorsi proporsi.
 */
export function RuangUMKMLogo({ variant = 'default', className = '' }: RuangUMKMLogoProps) {
  if (BRAND.officialLogoUrl) {
    const isLight = variant === 'light';

    return (
      <span className={`inline-flex items-center shrink-0 ${className}`}>
        <img
          src={BRAND.officialLogoUrl}
          alt="Logo Ruang UMKM"
          className={`${isLight ? 'h-20 sm:h-24' : 'h-12 sm:h-14'} w-auto object-contain block`}
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="11"
          fill={isLight ? '#FFFFFF' : '#075B43'}
        />
        <path
          d="M11 26.5V16.5C11 14.567 12.567 13 14.5 13H21.5C24.5376 13 27 15.4624 27 18.5C27 20.89 25.47 22.92 23.33 23.67L27.5 29H23.2L19.45 24H14.5V26.5H11Z"
          fill={isLight ? '#075B43' : '#F9F8F1'}
        />
        <path
          d="M14.5 20.5H21.2C22.415 20.5 23.4 19.6046 23.4 18.5C23.4 17.3954 22.415 16.5 21.2 16.5H14.5V20.5Z"
          fill={isLight ? '#FFFFFF' : '#075B43'}
        />
        <circle cx="29.5" cy="11.5" r="3.5" fill="#F4770B" />
        <path
          d="M27.5 29H31L29.25 25.5L27.5 29Z"
          fill="#FFBE18"
        />
      </svg>
      <span
        className={`font-heading text-xl font-extrabold tracking-tight leading-none whitespace-nowrap ${
          isLight ? 'text-white' : 'text-[#075B43]'
        }`}
      >
        Ruang <span className={isLight ? 'text-[#FFBE18]' : 'text-[#F4770B]'}>UMKM</span>
      </span>
    </span>
  );
}
