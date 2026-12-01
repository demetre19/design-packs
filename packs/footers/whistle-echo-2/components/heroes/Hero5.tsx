/* Echo: Centered CTA pill-free button carries a crisp left #166F64 blade that glides across on hover. */
'use client';

import { ArrowRight, TreePine } from 'lucide-react';

export function Hero5() {
  return (
    <section className="rounded-2xl bg-[#FFFFFF] border border-[#D9E6E3] px-8 py-16 md:py-22 text-center">
      {/* Echo: Centered CTA pill-free button carries a crisp left #166F64 blade that glides across on hover. */}
      <div className="max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64]">
          <TreePine className="w-4 h-4 shrink-0" />
          <span>18,200+ Trees Planted · Tree-Nation Partner</span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#132A26] text-balance">
          Spotless Melbourne spaces. Zero lock-in contracts.
        </h1>

        <p className="mt-4 text-base leading-[1.6] text-[#4B6762]">
          Every scheduled clean plants one native tree and uses biodegradable Australian eucalyptus
          oil formulas.
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="group relative overflow-hidden inline-flex items-center gap-3 rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] px-7 py-3.5 text-sm font-medium text-[#132A26] cursor-pointer whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.09] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <span className="relative z-10">Get Your Tailored Quote</span>
            <ArrowRight className="relative z-10 w-4 h-4 text-[#166F64]" />
          </button>
        </div>
      </div>
    </section>
  );
}
