/* Mechanism: Eucalyptus Concentration Calibration Dial Slider | Interaction: Adjusting range updates live plant-oil percentage and workplace surface match | Duration: 220ms */
'use client';

import React, { useState } from 'react';

export function Ui10() {
  const [pct, setPct] = useState(90);

  const label =
    pct >= 85
      ? 'Full 90% Botanical Sanitisation (Clinical & Office Standard)'
      : pct >= 70
      ? 'Gentle Glass & Childcare Timber Mist'
      : 'Light Daily Dust & Partition Wipe';

  return (
    <div className="max-w-md rounded-2xl border border-[#DCE5E2] bg-white p-5">
      {/* Mechanism: Eucalyptus Concentration Calibration Dial Slider | Interaction: Continuous input adjusts concentration track and surface guidance | Duration: 220ms */}
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor="ui10-euc" className="text-xs font-semibold text-[#14201E]">
          Eucalyptus Oil Calibration
        </label>
        <span className="text-lg font-semibold tabular-nums text-[#166F64]">
          {pct}%
        </span>
      </div>

      <input
        id="ui10-euc"
        type="range"
        min={50}
        max={95}
        step={5}
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        className="mt-3 w-full accent-[#166F64] cursor-pointer"
      />

      <p className="mt-2 text-xs text-[#526460]">{label}</p>
    </div>
  );
}
