/* Mechanism: Morning Clean Pass Sweep Progress Indicator | Interaction: Clicking advance moves the dry-sheen sweep through the 4 morning clean zones | Duration: 260ms */
'use client';

import React, { useState } from 'react';
import { SweepTab } from '../echo/EchoPrimitives';

const PASSES = [
  'Restrooms (Terracotta)',
  'Kitchenette (Green)',
  'Workfloor Desks (Cobalt)',
  'Atrium Glass & Lockup',
] as const;

export function Ui11() {
  const [step, setStep] = useState(3);
  const pct = Math.round((step / PASSES.length) * 100);

  return (
    <div className="max-w-md rounded-2xl border border-[#DCE5E2] bg-white p-5">
      {/* Mechanism: Morning Clean Pass Sweep Progress Indicator | Interaction: Advancing zones smoothly translates the eucalyptus progress ribbon | Duration: 260ms */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SweepTab />
          <span className="text-xs font-semibold text-[#14201E]">
            06:00 AM Floor Progress
          </span>
        </div>
        <span className="text-xs font-semibold tabular-nums text-[#166F64]">
          {pct}% · {step}/4
        </span>
      </div>

      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E6ECEA]">
        <div
          className="h-full rounded-full bg-[#166F64] transition-all duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <span className="text-[#526460]">Active: {PASSES[step - 1]}</span>
        <button
          type="button"
          onClick={() => setStep((s) => (s >= PASSES.length ? 1 : s + 1))}
          className="font-semibold text-[#166F64] hover:underline cursor-pointer"
        >
          Advance Zone
        </button>
      </div>
    </div>
  );
}
