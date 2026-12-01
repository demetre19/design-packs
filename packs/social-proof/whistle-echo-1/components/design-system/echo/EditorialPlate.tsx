import React from 'react';
import type { ArchiveEntry } from '@/lib/editorial-data';

export function EditorialPlate({
  seed,
  label,
  className = 'h-48 w-full',
}: {
  seed: ArchiveEntry['plateSeed'];
  label?: string;
  className?: string;
}) {
  const palette =
    seed === 'clinic'
      ? { a: '#FFFFFF', b: '#EBF3F0', c: '#D8E7E1', accent: '#166F64' }
      : seed === 'canopy'
      ? { a: '#F7F9F8', b: '#E6F0EC', c: '#CDE1DA', accent: '#166F64' }
      : seed === 'glass'
      ? { a: '#FFFFFF', b: '#EEF5F7', c: '#DCE8EC', accent: '#166F64' }
      : { a: '#FFFFFF', b: '#F4F8F6', c: '#E1ECE7', accent: '#166F64' };

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 600 280"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`plate-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={palette.a} />
            <stop offset="65%" stopColor={palette.b} />
            <stop offset="100%" stopColor={palette.c} />
          </linearGradient>
        </defs>
        <rect width="600" height="280" fill={`url(#plate-${seed})`} />
        <polygon points="120,0 320,0 440,280 220,280" fill="#FFFFFF" fillOpacity="0.52" />
        <rect x="44" y="42" width="190" height="128" rx="10" fill="#FFFFFF" fillOpacity="0.85" stroke="#DCE5E2" />
        <line x1="44" y1="205" x2="556" y2="205" stroke={palette.accent} strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="468" cy="108" r="46" fill={palette.accent} fillOpacity="0.09" />
        <path
          d="M446 122 C458 92, 478 92, 492 122"
          stroke={palette.accent}
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 rounded-lg border border-[#DCE5E2] bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#14201E]">
          {label}
        </span>
      )}
    </div>
  );
}
