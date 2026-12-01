/* Mechanism: Pure-Water 000 PPM Glass Meter Calibration Control (Wildcard 2) | Interaction: Toggling test switches live readout between Mains Tap (180 PPM) and Deionised Pole Rinse (000 PPM) | Duration: 240ms */
'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

export function Ui13() {
  const [filtered, setFiltered] = useState(true);

  return (
    <button
      type="button"
      onClick={() => setFiltered((f) => !f)}
      className="group flex w-full max-w-sm items-center justify-between gap-4 rounded-2xl border border-[#DCE5E2] bg-white px-5 py-3.5 text-left transition-colors duration-[240ms] hover:border-[#166F64] cursor-pointer"
    >
      {/* Mechanism: Pure-Water 000 PPM Meter Calibration | Interaction: Toggles deionised filtration stage readout | Duration: 240ms */}
      <div className="flex items-center gap-3">
        <EucalyptusDroplet active={filtered} />
        <div>
          <p className="text-xs font-semibold text-[#14201E]">
            {filtered ? 'Deionised Window Rinse' : 'Unfiltered Melbourne Mains'}
          </p>
          <p className="text-[11px] text-[#526460]">
            {filtered ? 'Streak-free evaporation' : 'Leaves mineral spots'}
          </p>
        </div>
      </div>

      <span className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-[#166F64]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {filtered ? '000 PPM' : '180 PPM'}
      </span>
    </button>
  );
}
