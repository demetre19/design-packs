/* Record type: Eucalyptus Dilution Batch Slip | Echo: Eucalyptus Droplet expanding beside concentration ratio | Hover: Bottom safety dilution annotation glides smoothly up from rest */
import React from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Card1() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-sm overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-5 transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Eucalyptus Dilution Batch Slip | Echo: Eucalyptus Droplet | Hover: Sliding SDS dosage annotation reveals */}
      <div className="flex items-center justify-between text-[11px] font-medium tabular-nums text-[#526460]">
        <span>BATCH · 90E-MEL</span>
        <span>pH 7.1 · BIODEGRADABLE</span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-base font-semibold text-[#14201E]">
          Australian Eucalyptus Mist
        </h3>
        <span className="inline-flex items-center gap-1.5 text-lg font-semibold tabular-nums text-[#166F64]">
          <EucalyptusDroplet active />
          90%
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E6ECEA] pt-3 text-xs">
        <div>
          <p className="text-[#526460]">Dilution</p>
          <p className="font-semibold tabular-nums text-[#14201E]">1 : 20 Cold Water</p>
        </div>
        <div>
          <p className="text-[#526460]">Drying Time</p>
          <p className="font-semibold tabular-nums text-[#14201E]">90 Seconds</p>
        </div>
      </div>

      {/* Hover-revealed secondary layer */}
      <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">
        <p className="border-t border-dashed border-[#DCE5E2] pt-2.5 text-[11px] leading-relaxed text-[#526460]">
          SDS Verified · Zero synthetic quats · Truganina Mix Room
        </p>
      </div>
    </article>
  );
}
