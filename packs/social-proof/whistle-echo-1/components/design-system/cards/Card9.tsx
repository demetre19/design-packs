/* Record type: Tree Nation Country Parcel Receipt (Horizontal) | Echo: Microfibre Fold tucked bottom-right | Hover: Secondary planting parcel allocation drawer glides open */
import React from 'react';
import { Leaf } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Card9() {
  return (
    <article
      tabIndex={0}
      className="group relative w-full overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5 pb-9 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Tree Nation Country Parcel Receipt | Echo: Microfibre Fold | Hover: Country allocation coordinates slide open beneath receipt line */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#166F64] border border-[#DCE5E2]">
            <Leaf className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
              TREE NATION RECEIPT · PARCEL #07
            </p>
            <h3 className="text-base font-semibold text-[#14201E]">
              Cambridge University Press — 2026 Allocation
            </h3>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-2xl font-semibold tabular-nums text-[#14201E]">260 Trees</p>
          <p className="text-xs text-[#526460]">1 cleaning visit = 1 verified sapling</p>
        </div>
      </div>

      {/* Hover-revealed secondary layer */}
      <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-16 group-hover:opacity-100 group-focus-visible:max-h-16 group-focus-visible:opacity-100">
        <p className="border-t border-[#DCE5E2] pt-2.5 text-xs text-[#526460]">
          Verified part of 12.95 ha reforested across 11 countries · Logged automatically after Friday lockup.
        </p>
      </div>

      <MicrofibreFoldCorner />
    </article>
  );
}
