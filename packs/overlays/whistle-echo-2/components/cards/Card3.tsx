/* Record type: Inverted Tree-Nation Ledger Card | Echo: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms across #166F64 ground | Hover: Blooms plume concentrically and slides country count laterally. */
'use client';

import { TreePine } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Card3() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#166F64] text-white p-7 min-h-[240px] flex flex-col justify-between max-w-xs">
      {/* Record type: Inverted Tree-Nation Ledger Card | Echo: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms across #166F64 ground | Hover: Blooms plume concentrically and slides country count laterally. */}
      <EucalyptusPlume tone="dark" />
      <div className="relative z-10 flex items-center justify-between">
        <TreePine className="w-5 h-5 text-[#C8E4DF]" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8E4DF]">
          1 Visit = 1 Tree
        </span>
      </div>
      <div className="relative z-10">
        <p className="text-4xl font-semibold tracking-tight tabular-nums">18,200+</p>
        <p className="mt-1 text-sm text-[#D9ECE8]">Trees planted across 12.95 ha</p>
        <div className="mt-3 overflow-hidden">
          <p className="text-xs text-[#A7D8D1] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
            Verified in 11 countries via Tree-Nation
          </p>
        </div>
      </div>
    </article>
  );
}
