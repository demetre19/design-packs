/* Echo: 05 The Sunlit Threshold — an 18-degree morning daylight shaft glides across the sunlit studio surface. */
'use client';

import { ArrowRight, Leaf, ShieldCheck } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Hero1() {
  return (
    <section className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F8F6] to-[#E1EEEC] border border-[#D9E6E3] px-8 py-16 md:px-14 md:py-24">
      {/* Echo: 05 The Sunlit Threshold — an 18-degree morning daylight shaft glides across the sunlit studio surface. */}
      <SunlitShaft />
      <div className="relative z-10 max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Melbourne Commercial &amp; Eco Cleaning · Since {WHISTLE_BRAND.founded}
        </p>
        <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#132A26] text-balance">
          Clear workspaces shaped by eucalyptus care and quiet precision.
        </h1>
        <p className="mt-5 text-base leading-[1.6] text-[#4B6762] max-w-2xl">
          Dedicated police-checked cleaners across Melbourne CBD and inner suburbs. Zero lock-in
          contracts, 90% eucalyptus oil formulas, and one tree planted on every visit.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#quote"
            className="inline-flex items-center gap-3 rounded-xl bg-[#166F64] hover:bg-[#0F524A] transition-colors duration-[260ms] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap"
          >
            <span>Request a 24-Hour Quote</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>

          <div className="flex items-center gap-5 text-xs font-medium text-[#4B6762]">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Leaf className="w-4 h-4 text-[#166F64]" />
              <span>1 Visit = 1 Tree Planted</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 text-[#166F64]" />
              <span>ISO Medical &amp; Childcare</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
