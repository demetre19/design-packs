/* Mechanism: SDS Margin Annotation Tooltip Trigger | Interaction: Hover or tap glides an inline eucalyptus SDS margin callout smoothly upward | Duration: 220ms */
'use client';

import React, { useState } from 'react';
import { Info } from 'lucide-react';

export function Ui9() {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4">
      {/* Mechanism: SDS Margin Annotation Tooltip Trigger | Interaction: Hover/focus or tap glides annotation card smoothly upward | Duration: 220ms */}
      <span className="text-sm font-medium text-[#14201E]">
        90% Eucalyptus Oil Formulation
      </span>

      <div className="group relative inline-flex">
        <button
          type="button"
          onClick={() => setPinned((p) => !p)}
          aria-expanded={pinned}
          aria-label="Inspect biodegradable SDS note"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-[#F7F9F8] px-2.5 py-1 text-[11px] font-semibold text-[#166F64] transition-colors duration-[220ms] hover:border-[#166F64] cursor-pointer"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>SDS Ref</span>
        </button>

        <div
          role="tooltip"
          className={`absolute bottom-full left-1/2 z-30 mb-2 w-60 -translate-x-1/2 rounded-xl border border-[#166F64]/35 bg-white p-3 text-[11px] leading-relaxed text-[#526460] shadow-[0_8px_20px_rgba(20,32,30,0.08)] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            pinned
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-1.5 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100'
          }`}
        >
          <p className="font-semibold text-[#14201E]">Biodegradable 1:20 Dilution</p>
          <p className="mt-0.5">Zero harsh quats, safe for childcare mats and clinical surfaces.</p>
        </div>
      </div>
    </div>
  );
}
