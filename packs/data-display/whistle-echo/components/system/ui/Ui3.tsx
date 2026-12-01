'use client';
/* Mechanism: Window Squeegee Blade | Interaction: 14-degree daylight refraction glides horizontally across primary CTA | Duration: 220ms */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';

export function Ui3({label = 'Request a Quote'}: {label?: string}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative overflow-hidden rounded-xl bg-[#166F64] px-5 py-3 text-sm font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
    >
      {/* Mechanism: Window Squeegee Blade | Interaction: 14-degree light sheen passes horizontally | Duration: 220ms */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
        style={{
          transform: hovered ? 'translateX(210%) skewX(-14deg)' : 'translateX(-20%) skewX(-14deg)',
          opacity: hovered ? 0.95 : 0.4,
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </button>
  );
}
