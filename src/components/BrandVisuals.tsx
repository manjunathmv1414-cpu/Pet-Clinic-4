import React, { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
}

export function ClinicImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'relative overflow-hidden bg-[#F1E9D6]',
  priority = false,
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${wrapperClassName} flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1E9D6] via-[#FAF5E8] to-[#FFBF69]/25`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="w-8 h-8 text-[#00A676] mb-3 opacity-80" strokeWidth={1.6} />
        <span className="text-xs font-medium text-[#505B78] max-w-[22ch] leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}

/** Refined geometric oak-leaf + paw emblem for brand identity */
export function OakwoodMark({ className = 'w-7 h-7', light = false }: { className?: string; light?: boolean }) {
  const primary = light ? '#FAF5E8' : '#0A1128';
  const accent = '#00A676';
  const warm = '#FFBF69';
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 33C25.5 33 30 27.6 30 21.4C30 15.8 25.2 12.6 18 12.6C10.8 12.6 6 15.8 6 21.4C6 27.6 10.5 33 18 33Z"
        fill={accent}
      />
      <ellipse cx="10.2" cy="10.5" rx="3.1" ry="4.2" transform="rotate(-18 10.2 10.5)" fill={primary} />
      <ellipse cx="18" cy="7.4" rx="3.2" ry="4.4" fill={warm} />
      <ellipse cx="25.8" cy="10.5" rx="3.1" ry="4.2" transform="rotate(18 25.8 10.5)" fill={primary} />
      <path
        d="M18 18.2V27.6M18 23.2L22.2 20.4M18 24.8L13.8 22"
        stroke={light ? '#0A1128' : '#FAF5E8'}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Sculpted subtle 3D-shaded floating paw medallion for hero editorial storytelling */
export function SculptedPawGraphic({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="pawPadMain" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFD89E" />
          <stop offset="58%" stopColor="#FFBF69" />
          <stop offset="100%" stopColor="#E49635" />
        </radialGradient>
        <radialGradient id="pawToeEmerald" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#3BD1A1" />
          <stop offset="60%" stopColor="#00A676" />
          <stop offset="100%" stopColor="#007351" />
        </radialGradient>
        <filter id="softPawShadow" x="-15%" y="-10%" width="130%" height="135%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0A1128" floodOpacity="0.14" />
        </filter>
      </defs>
      <g filter="url(#softPawShadow)">
        <ellipse cx="23" cy="36" rx="8.5" ry="12" transform="rotate(-24 23 36)" fill="url(#pawToeEmerald)" />
        <ellipse cx="40" cy="24" rx="8.5" ry="12.5" transform="rotate(-7 40 24)" fill="url(#pawToeEmerald)" />
        <ellipse cx="58" cy="24" rx="8.5" ry="12.5" transform="rotate(8 58 24)" fill="url(#pawToeEmerald)" />
        <ellipse cx="74" cy="37" rx="8.5" ry="12" transform="rotate(24 74 37)" fill="url(#pawToeEmerald)" />
        <path
          d="M48 42C36 42 26 51.5 26 62.5C26 71.5 33 77 41 75.5C45.2 74.7 50.8 74.7 55 75.5C63 77 70 71.5 70 62.5C70 51.5 60 42 48 42Z"
          fill="url(#pawPadMain)"
        />
        <ellipse cx="41" cy="53" rx="6" ry="3.2" transform="rotate(-18 41 53)" fill="#FFFDF8" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/** Minimal continuous-line dog & cat studio motif */
export function PetLineIllustration({
  variant = 'cat',
  className = 'w-16 h-16',
}: {
  variant?: 'cat' | 'dog' | 'stethoscope' | 'heartbeat';
  className?: string;
}) {
  if (variant === 'stethoscope') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 12V24C18 31.7 24.3 38 32 38C39.7 38 46 31.7 46 24V12"
          stroke="#0A1128"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M32 38V45C32 50 36 54 41 54C46 54 50 50 50 45V36"
          stroke="#00A676"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="50" cy="31" r="5" stroke="#FE5F55" strokeWidth="2" />
        <circle cx="18" cy="12" r="2.5" fill="#FFBF69" />
        <circle cx="46" cy="12" r="2.5" fill="#FFBF69" />
      </svg>
    );
  }

  if (variant === 'heartbeat') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <path
          d="M32 52C32 52 12 40 12 24.5C12 17.6 17.4 13 23.4 13C27.4 13 30.3 15.1 32 18C33.7 15.1 36.6 13 40.6 13C46.6 13 52 17.6 52 24.5C52 40 32 52 32 52Z"
          stroke="#0A1128"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 31H25L28.5 24L33.5 38L37 31H47"
          stroke="#00A676"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'dog') {
    return (
      <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
        <path
          d="M22 26C17 20 14 27 16 36C17 40 20 42 23 41"
          stroke="#0A1128"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M50 26C55 20 58 27 56 36C55 40 52 42 49 41"
          stroke="#0A1128"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M23 28C23 20.8 28.8 16 36 16C43.2 16 49 20.8 49 28V39C49 47 43.2 53 36 53C28.8 53 23 47 23 39V28Z"
          stroke="#0A1128"
          strokeWidth="2"
        />
        <circle cx="30.5" cy="31.5" r="2" fill="#0A1128" />
        <circle cx="41.5" cy="31.5" r="2" fill="#0A1128" />
        <path d="M33 39.5C34.5 41.2 37.5 41.2 39 39.5" stroke="#00A676" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 39V44M32.5 45.5C34 47.2 38 47.2 39.5 45.5" stroke="#FE5F55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 31L18 16L30 23C33.8 22 38.2 22 42 23L54 16L51 31C53 35.5 53 41 50 46C46.5 51.5 41.5 54 36 54C30.5 54 25.5 51.5 22 46C19 41 19 35.5 21 31Z"
        stroke="#0A1128"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="29.5" cy="35" r="2" fill="#0A1128" />
      <circle cx="42.5" cy="35" r="2" fill="#0A1128" />
      <path d="M34 41.5L36 43.5L38 41.5" stroke="#FE5F55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 39H22M14 44H22M50 39H59M50 44H58" stroke="#00A676" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Organic botanical arch divider between sections */
export function OrganicSectionDivider({
  topColor = '#FAF5E8',
  bottomColor = '#0A1128',
}: {
  topColor?: string;
  bottomColor?: string;
}) {
  return (
    <div style={{ backgroundColor: topColor }} className="w-full overflow-hidden leading-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-7 sm:h-10 md:h-12 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C260 56 540 0 860 22C1120 40 1300 18 1440 6V56H0V24Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
