'use client';

import type { ReactNode } from 'react';

/* Single-effect rule: every Echo decorator animates strictly ONE CSS property (transform OR opacity OR colors) on a single DOM node. */

export function SqueegeePass({
  active = false,
  tone = 'light',
}: {
  active?: boolean;
  tone?: 'light' | 'dark';
}) {
  const fillClass =
    tone === 'dark'
      ? 'bg-[#0F524A] border-r-2 border-[#A7D8D1]'
      : 'bg-[#166F64]/[0.07] border-r-2 border-[#166F64]';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 left-0 w-full ${fillClass} transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active ? 'translate-x-0' : '-translate-x-[calc(100%-2px)] group-hover:translate-x-0'
      }`}
    />
  );
}

export function EucalyptusPlume({
  active = false,
  tone = 'light',
}: {
  active?: boolean;
  tone?: 'light' | 'dark';
}) {
  const fillClass = tone === 'dark' ? 'bg-white/[0.14]' : 'bg-[#166F64]/[0.12]';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -top-5 -right-5 w-14 h-14 rounded-full ${fillClass} transition-transform duration-[380ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        active ? 'scale-[5.5]' : 'scale-100 group-hover:scale-[5.5]'
      }`}
    />
  );
}

export function MicrofibreFold({
  active = false,
  tone = 'light',
}: {
  active?: boolean;
  tone?: 'light' | 'dark';
}) {
  const fillClass =
    tone === 'dark'
      ? 'bg-[#A7D8D1]/25 text-[#A7D8D1]'
      : 'bg-[#166F64]/[0.15] text-[#166F64]';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 right-0 w-7 h-7 rounded-tl-2xl ${fillClass} flex items-center justify-center transition-transform duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        active
          ? '-translate-x-1 -translate-y-1'
          : 'translate-x-0 translate-y-0 group-hover:-translate-x-1 group-hover:-translate-y-1'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
    </span>
  );
}

export function CalibrationTicks({
  active = false,
  children,
  className = '',
}: {
  active?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        aria-hidden="true"
        className={`w-[2.5px] h-4 rounded-full bg-[#166F64] shrink-0 transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? '-translate-x-1.5' : 'translate-x-0 group-hover:-translate-x-1.5'
        }`}
      />
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`w-[2.5px] h-4 rounded-full bg-[#166F64] shrink-0 transition-transform duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'translate-x-1.5' : 'translate-x-0 group-hover:translate-x-1.5'
        }`}
      />
    </span>
  );
}

export function SunlitShaft({
  active = false,
}: {
  active?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-y-8 left-0 w-28 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active
          ? 'translate-x-[260px] rotate-[18deg]'
          : '-translate-x-4 rotate-[18deg] group-hover:translate-x-[260px]'
      }`}
    />
  );
}

export function BreathMark({
  active = false,
  tone = 'light',
  children,
}: {
  active?: boolean;
  tone?: 'light' | 'dark';
  children: ReactNode;
}) {
  const borderClass =
    tone === 'dark'
      ? 'border-l-[#A7D8D1] border-r-[#A7D8D1]'
      : 'border-l-[#166F64] border-r-[#166F64]';

  return (
    <span className="relative w-8 h-8 inline-flex items-center justify-center shrink-0">
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full border-l-[1.75px] border-r-[1.75px] border-t-[1.75px] border-b-[1.75px] ${borderClass} border-t-transparent border-b-transparent transition-transform duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'rotate-45' : 'rotate-0 group-hover:rotate-45'
        }`}
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </span>
  );
}
