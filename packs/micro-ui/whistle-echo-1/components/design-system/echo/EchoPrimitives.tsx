/* Echo: Reusable single-effect primitives for all six Whistle Clean Echoes */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Echo 01: The Breath of Clearance (220ms)
 * Soft 1.5px rounded corner apertures that part 4px outward on hover/focus
 * while a light eucalyptus wash fills the interior.
 */
export function BreathButton({
  children,
  onClick,
  href,
  type = 'button',
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  className?: string;
}) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg bg-[#166F64]/[0.08] opacity-0 scale-95 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 rounded-tl-[4px] border-t-[1.5px] border-l-[1.5px] border-[#166F64]/40 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-[#166F64] group-focus-visible:-translate-x-1 group-focus-visible:-translate-y-1 group-focus-visible:border-[#166F64]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 rounded-br-[4px] border-r-[1.5px] border-b-[1.5px] border-[#166F64]/40 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-[#166F64] group-focus-visible:translate-x-1 group-focus-visible:translate-y-1 group-focus-visible:border-[#166F64]"
      />
      <span className="relative z-10 inline-flex items-center gap-2 text-[#14201E] transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#166F64] whitespace-nowrap">
        {children}
      </span>
    </>
  );

  const classes = `group relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium cursor-pointer focus-visible:outline-none ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

/**
 * Echo 02: The Microfibre Sweep (260ms)
 * Leading 5px vertical cloth-tab + single 12-degree translucent dry-sheen pass left-to-right.
 */
export function SweepSheenOverlay() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-2/3 -translate-x-full opacity-0 transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[170%] group-hover:opacity-100 group-focus-within:translate-x-[170%] group-focus-within:opacity-100"
      style={{
        background:
          'linear-gradient(102deg, transparent 0%, rgba(22, 111, 100, 0.08) 48%, rgba(255, 255, 255, 0.65) 56%, transparent 100%)',
      }}
    />
  );
}

export function SweepTab() {
  return (
    <span
      aria-hidden="true"
      className="h-6 w-1.5 shrink-0 rounded-full bg-[#166F64]/25 transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#166F64] group-hover:scale-y-110"
    />
  );
}

/**
 * Echo 03: The Microfibre Fold (220ms)
 * Softly curved 14px bottom-right corner fold in tinted #166F64 that fills to solid
 * #166F64 and glides its arrow diagonally on hover.
 */
export function MicrofibreFoldCorner({
  icon,
}: {
  icon?: React.ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 flex h-8 w-8 origin-bottom-right items-center justify-center rounded-tl-[16px] bg-[#166F64]/[0.12] text-[#166F64] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:bg-[#166F64] group-hover:text-white group-focus-visible:scale-[1.08] group-focus-visible:bg-[#166F64] group-focus-visible:text-white"
    >
      <span className="transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[1px] group-hover:-translate-y-[1px]">
        {icon ?? <ArrowUpRight className="h-3.5 w-3.5" />}
      </span>
    </span>
  );
}

/**
 * Echo 04: The Eucalyptus Droplet (240ms)
 * Quiet 6px inline eucalyptus bead settling into a soft horizontal meniscus
 * with a single expanding surface-tension ring on hover/active.
 */
export function EucalyptusDroplet({ active = false }: { active?: boolean }) {
  return (
    <span className="relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center">
      <span
        aria-hidden="true"
        className="absolute h-3.5 w-3.5 rounded-full border border-[#166F64]/40 opacity-0 scale-50 transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-80 group-hover:scale-[1.35] group-focus-visible:opacity-80 group-focus-visible:scale-[1.35]"
      />
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#166F64] group-hover:scale-x-[1.6] group-hover:scale-y-[0.8] ${
          active ? 'bg-[#166F64] scale-110' : 'bg-[#166F64]/30'
        }`}
      />
    </span>
  );
}

/**
 * Echo 05: The Canopy Arch (230ms)
 * Softly curved eucalyptus canopy crest along the top crown of impact & stat cards.
 */
export function CanopyArchCrown() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-28 -translate-x-1/2 origin-top rounded-b-full bg-[#166F64]/[0.1] scale-x-90 scale-y-75 transition-all duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-125 group-hover:scale-y-125 group-hover:bg-[#166F64]/[0.2] group-focus-within:scale-x-125 group-focus-within:bg-[#166F64]/[0.2]"
    />
  );
}

/**
 * Echo 06: The Whistle Curve (240ms)
 * Rounded double-curve breeze wave that glides 4px forward while a harmonic curve fades in.
 */
export function WhistleCurveMark() {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="20"
      viewBox="0 0 38 24"
      fill="none"
      className="shrink-0 overflow-visible"
    >
      <path
        d="M3 10C8 5 14 5 19 10C24 15 30 15 34 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        className="opacity-45 transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-x-1 group-focus-visible:opacity-100 group-focus-visible:translate-x-1"
      />
      <path
        d="M6 16.5C10.5 12.5 15.5 12.5 20 16.5C24.5 20.5 29.5 20.5 33 16.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        className="opacity-0 -translate-x-1 transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-60 group-hover:translate-x-1 group-focus-visible:opacity-60 group-focus-visible:translate-x-1"
      />
    </svg>
  );
}
