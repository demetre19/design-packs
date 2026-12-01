/* Mechanism: Floorplate Area Calibrator | Interaction: 04 The 90-Day Calibration — open #166F64 bracket ticks expand around live floorplate readings | Duration: 260ms */
'use client';

import { useState } from 'react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Ui11() {
  const [sqm, setSqm] = useState(320);
  const hours = (sqm / 160).toFixed(1);

  return (
    <div className="group max-w-sm rounded-2xl bg-white border border-[#D9E6E3] p-5">
      {/* Mechanism: Floorplate Area Calibrator | Interaction: 04 The 90-Day Calibration — open #166F64 bracket ticks expand around live floorplate readings | Duration: 260ms */}
      <div className="flex items-baseline justify-between">
        <label htmlFor="ui11-range" className="text-xs font-semibold text-[#132A26]">
          Studio Floor Area
        </label>
        <span className="text-sm font-semibold text-[#166F64] tabular-nums">
          <CalibrationTicks>{sqm} m²</CalibrationTicks>
        </span>
      </div>
      <input
        id="ui11-range"
        type="range"
        min={100}
        max={1000}
        step={20}
        value={sqm}
        onChange={(e) => setSqm(Number(e.target.value))}
        className="mt-3 w-full accent-[#166F64] cursor-pointer"
      />
      <div className="mt-2 flex justify-between text-xs text-[#4B6762] tabular-nums">
        <span>Est. clean window: {hours} hrs</span>
        <span>1 visit = 1 tree</span>
      </div>
    </div>
  );
}
