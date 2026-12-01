/* Echo: 02 The Eucalyptus Plume — translucent botanical meniscus diffuses across the Tree-Nation ledger panel and CTA. */
'use client';

import { ArrowUpRight, TreePine } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Stats2() {
  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical meniscus diffuses across the Tree-Nation ledger panel and CTA. */}
      <div className="lg:col-span-6">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          <TreePine className="w-4 h-4" />
          <span>Verified Reforestation Ledger</span>
        </div>
        <h2 className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
          18,200 trees planted across 11 countries
        </h2>
        <p className="mt-3 text-sm leading-[1.6] text-[#4B6762]">
          Every single cleaning visit across Melbourne automatically funds one tree planted via
          Tree-Nation—totalling 12.95 reforested hectares to date.
        </p>

        <a
          href="https://tree-nation.com/profile/impact/whistle-clean"
          className="group relative overflow-hidden mt-6 inline-flex items-center gap-2 rounded-2xl bg-white border border-[#D9E6E3] px-5 py-3 text-sm font-medium text-[#132A26]"
        >
          <EucalyptusPlume />
          <span className="relative z-10">View Tree-Nation Footprint</span>
          <ArrowUpRight className="relative z-10 w-4 h-4 text-[#166F64]" />
        </a>
      </div>

      <div className="group relative overflow-hidden lg:col-span-6 rounded-2xl bg-white border border-[#D9E6E3] p-6 space-y-4">
        <EucalyptusPlume />
        <div className="relative z-10 flex justify-between text-xs font-medium text-[#4B6762]">
          <span>Total Area Restored</span>
          <span className="font-semibold text-[#132A26] tabular-nums">12.95 hectares</span>
        </div>
        <div className="relative z-10 h-2.5 rounded-full bg-[#EBF2F0] overflow-hidden">
          <div className="h-full w-4/5 bg-[#166F64] rounded-full" />
        </div>
        <div className="relative z-10 grid grid-cols-2 gap-4 pt-2 border-t border-[#EBF2F0] text-sm">
          <div>
            <p className="text-xs text-[#4B6762]">Formula Purity</p>
            <p className="font-semibold text-[#132A26] tabular-nums">90% Eucalyptus Oil</p>
          </div>
          <div>
            <p className="text-xs text-[#4B6762]">Liners &amp; Bags</p>
            <p className="font-semibold text-[#132A26]">100% Biodegradable</p>
          </div>
        </div>
      </div>
    </section>
  );
}
