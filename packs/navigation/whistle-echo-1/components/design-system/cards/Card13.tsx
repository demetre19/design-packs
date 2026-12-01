/* Record type: Horizontal Pure-Water Window Clarity Strip | Echo: Microfibre Sweep light pass across glass strip | Hover: Translucent 102-degree sheen sweeps cleanly left-to-right */
import React from 'react';
import { Sparkles } from 'lucide-react';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

export function Card13() {
  return (
    <article
      tabIndex={0}
      className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-gradient-to-r from-white via-[#F7F9F8] to-[#E6F0EC] px-6 py-4 focus-visible:outline-2 focus-visible:outline-[#166F64] sm:flex-row sm:items-center"
    >
      {/* Record type: Horizontal Pure-Water Window Clarity Strip | Echo: Microfibre Sweep | Hover: Translucent dry-sheen glides edge-to-edge */}
      <SweepSheenOverlay />

      <div className="relative z-10 flex items-center gap-3">
        <SweepTab />
        <div>
          <p className="text-sm font-semibold text-[#14201E]">
            000 PPM Pure-Water Atrium &amp; Storefront Glazing
          </p>
          <p className="text-xs text-[#526460]">
            Carbon-fibre pole reach · Zero hard-water mineral spotting across Southbank &amp; CBD
          </p>
        </div>
      </div>

      <span className="relative z-10 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#166F64]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        Streak-Free Guarantee
      </span>
    </article>
  );
}
