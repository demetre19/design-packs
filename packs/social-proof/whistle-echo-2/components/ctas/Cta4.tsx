/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom across the Tree-Nation band and eco button. */
'use client';

import { ArrowRight, TreePine } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Cta4() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#166F64] text-white px-8 py-12 md:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom across the Tree-Nation band and eco button. */}
      <EucalyptusPlume tone="dark" active />
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8E4DF]">
          <TreePine className="w-4 h-4" />
          <span>1 Cleaning Visit = 1 Tree Planted</span>
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white text-balance">
          Make your Melbourne workplace part of 18,200+ trees planted.
        </h2>
        <p className="mt-3 text-sm leading-[1.6] text-[#D9ECE8]">
          Verified Tree-Nation reforestation footprint across 12.95 hectares—included
          automatically on every routine clean.
        </p>
      </div>

      <button
        type="button"
        className="group relative z-10 overflow-hidden inline-flex items-center gap-2.5 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-[#132A26] cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
      >
        <EucalyptusPlume />
        <span className="relative z-10">Start Your Eco Clean</span>
        <ArrowRight className="relative z-10 w-4 h-4 text-[#166F64]" />
      </button>
    </section>
  );
}
