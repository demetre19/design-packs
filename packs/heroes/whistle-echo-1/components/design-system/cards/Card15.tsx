/* Record type: Inverted Rapid 24h Quote Turnaround Card | Echo: Breath of Clearance white brackets on teal surface | Hover: Clearance brackets expand around 24-hour promise */
import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';

export function Card15() {
  return (
    <a
      href="#quote"
      className="group relative flex max-w-sm flex-col justify-between rounded-2xl bg-[#166F64] p-6 text-white transition-colors duration-[220ms] hover:bg-[#125B52] focus-visible:outline-2 focus-visible:outline-[#14201E]"
    >
      {/* Record type: Inverted Rapid 24h Quote Turnaround Card | Echo: Breath of Clearance | Hover: White corner apertures part 4px around the card perimeter */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 h-3 w-3 rounded-tl-[4px] border-t-[1.5px] border-l-[1.5px] border-white/45 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-white"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 rounded-br-[4px] border-r-[1.5px] border-b-[1.5px] border-white/45 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-white"
      />

      <div className="flex items-center justify-between text-xs text-white/80">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          QUOTE SLA
        </span>
        <span className="tabular-nums">MELBOURNE</span>
      </div>

      <p className="mt-5 text-2xl font-semibold tabular-nums tracking-[-0.02em]">
        10-Min Call → 24h Quote
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-3 text-xs font-medium">
        <span>Schedule On-Site Walk</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-[220ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}
