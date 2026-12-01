/* Record type: Tall-Narrow Cleaner Site Placement Card | Echo: Breath of Clearance corner brackets on hover | Hover: Hidden cleaner continuity note slides smoothly open */
import React from 'react';
import { UserCheck } from 'lucide-react';

export function Card10() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-[260px] rounded-2xl border border-[#DCE5E2] bg-white p-5 transition-colors duration-[220ms] hover:border-[#166F64]/45 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Tall-Narrow Cleaner Site Placement Card | Echo: Breath of Clearance | Hover: Corner apertures open and continuity note reveals */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 rounded-tl-[4px] border-t-[1.5px] border-l-[1.5px] border-[#166F64]/35 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:border-[#166F64]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 rounded-br-[4px] border-r-[1.5px] border-b-[1.5px] border-[#166F64]/35 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:border-[#166F64]"
      />

      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F0EC] text-[#166F64]">
        <UserCheck className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="mt-4 text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
        DEDICATED PLACEMENT
      </p>
      <h3 className="mt-1 text-lg font-semibold text-[#14201E]">
        Same Familiar Face Every Week
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-[#526460]">
        Matched by suburb proximity to Fitzroy, Collingwood, or CBD tram corridors.
      </p>

      {/* Hover-revealed secondary layer */}
      <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
        <p className="border-t border-[#E6ECEA] pt-2.5 text-[11px] font-medium text-[#166F64]">
          Zero rotating strangers · Backup covered from Truganina roster
        </p>
      </div>
    </article>
  );
}
