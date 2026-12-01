/* Echo: Primary callout action carries a 2px vertical blade along its left border that passes across on hover. */
'use client';

import { ArrowRight } from 'lucide-react';

export function Cta1() {
  return (
    <section className="rounded-2xl bg-gradient-to-r from-[#FFFFFF] to-[#EBF2F0] border border-[#D9E6E3] px-8 py-12 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
      {/* Echo: Primary callout action carries a 2px vertical blade along its left border that passes across on hover. */}
      <div className="max-w-xl pl-5 border-l-2 border-[#166F64]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          24-Hour Turnaround
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          No lock-in contracts. Just clear communication and spotless mornings.
        </h2>
      </div>

      <button
        type="button"
        className="group relative overflow-hidden inline-flex items-center gap-3 rounded-xl bg-[#166F64] px-6 py-3.5 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <span className="relative z-10">Request a Quote</span>
        <ArrowRight className="relative z-10 w-4 h-4" />
      </button>
    </section>
  );
}
