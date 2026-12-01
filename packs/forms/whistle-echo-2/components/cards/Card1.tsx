/* Record type: Suburb Dispatch Strip | Echo: 2px #166F64 left edge sweeps horizontally across the strip | Hover: Slides secondary dispatch note into view from the left. */
'use client';

import { MapPin } from 'lucide-react';

export function Card1() {
  return (
    <article className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] px-5 py-3.5 flex items-center justify-between gap-4">
      {/* Record type: Suburb Dispatch Strip | Echo: 2px #166F64 left edge sweeps horizontally across the strip | Hover: Slides secondary dispatch note into view from the left. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <div className="relative z-10 flex items-center gap-3">
        <MapPin className="w-4 h-4 text-[#166F64] shrink-0" />
        <span className="text-sm font-semibold text-[#132A26]">Fitzroy &amp; Collingwood</span>
      </div>
      <div className="relative z-10 overflow-hidden text-xs text-[#4B6762]">
        <span className="inline-block -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
          05:30 AM Morning Run
        </span>
      </div>
    </article>
  );
}
