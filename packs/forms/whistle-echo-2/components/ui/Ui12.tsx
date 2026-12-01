/* Mechanism: Squeegee Pass Progress Bar | Interaction: Clicking Advance sweeps the 2px #166F64 leading blade laterally across the inspection bar | Duration: 240ms */
'use client';

import { useState } from 'react';

export function Ui12() {
  const [pct, setPct] = useState(50);

  return (
    <div className="max-w-sm rounded-xl bg-white border border-[#D9E6E3] p-5">
      {/* Mechanism: Squeegee Pass Progress Bar | Interaction: Clicking Advance sweeps the 2px #166F64 leading blade laterally across the inspection bar | Duration: 240ms */}
      <div className="flex items-center justify-between text-xs mb-2.5">
        <span className="font-semibold text-[#132A26]">Walkthrough Progress</span>
        <span className="font-semibold text-[#166F64] tabular-nums">{pct}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-[#EBF2F0] overflow-hidden">
        <div
          className="h-full bg-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-left"
          style={{ transform: `translateX(-${100 - pct}%)` }}
        />
      </div>
      <button
        type="button"
        onClick={() => setPct((p) => (p >= 100 ? 25 : p + 25))}
        className="mt-3 text-xs font-semibold text-[#166F64] cursor-pointer"
      >
        Advance Inspection Pass
      </button>
    </div>
  );
}
