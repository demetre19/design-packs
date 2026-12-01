/* Mechanism: Suburb Margin Indicator Link | Interaction: A resting 2px #166F64 left edge expands across the link base on hover | Duration: 240ms */
'use client';

import { ArrowRight } from 'lucide-react';

export function Ui2({ label = 'Fitzroy & Collingwood', href = '#fitzroy' }: { label?: string; href?: string }) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden inline-flex items-center gap-2.5 pl-3 pr-2 py-1.5 text-sm font-medium text-[#132A26] whitespace-nowrap"
    >
      {/* Mechanism: Suburb Margin Indicator Link | Interaction: A resting 2px #166F64 left edge expands across the link base on hover | Duration: 240ms */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.06] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <span className="relative z-10">{label}</span>
      <ArrowRight className="relative z-10 w-3.5 h-3.5 text-[#166F64]" />
    </a>
  );
}
