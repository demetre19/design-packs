/* Record type: Keyholder & Police Clearance Strip (Horizontal) | Echo: Microfibre Sweep dry-sheen pass along keyholding strip | Hover: Secondary verification ID drawer slides into view */
import React from 'react';
import { KeyRound } from 'lucide-react';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

export function Card2() {
  return (
    <article
      tabIndex={0}
      className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4 focus-visible:outline-2 focus-visible:outline-[#166F64] sm:flex-row sm:items-center"
    >
      {/* Record type: Keyholder & Police Clearance Strip | Echo: Microfibre Sweep | Hover: Reveals police check expiry & alarm pin status */}
      <SweepSheenOverlay />

      <div className="relative z-10 flex min-w-0 items-center gap-3.5">
        <SweepTab />
        <KeyRound className="h-4 w-4 shrink-0 text-[#166F64]" aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#14201E]">
            Assigned Cleaner · South Melbourne Suite
          </p>
          <p className="text-xs text-[#526460]">
            05:45 AM keyholder access · Consistent single-person placement
          </p>
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-center gap-4">
        <div className="translate-x-2 opacity-0 transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          <span className="text-[11px] font-medium tabular-nums text-[#166F64]">
            NPC-VIC #88412 · Cleared
          </span>
        </div>
        <span className="rounded-lg border border-[#DCE5E2] bg-[#F7F9F8] px-3 py-1 text-xs font-semibold tabular-nums text-[#14201E]">
          Fob 04
        </span>
      </div>
    </article>
  );
}
