/* Mechanism: Sunlit Studio Roster Switch | Interaction: 05 The Sunlit Threshold — toggling sweeps a bright daylight beam and slides the mineral indicator smoothly | Duration: 420ms */
'use client';

import { useState } from 'react';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Ui6() {
  const [afterHours, setAfterHours] = useState(true);

  return (
    <div className="inline-flex items-center gap-3.5">
      {/* Mechanism: Sunlit Studio Roster Switch | Interaction: 05 The Sunlit Threshold — toggling sweeps a bright daylight beam and slides the mineral indicator smoothly | Duration: 420ms */}
      <button
        type="button"
        role="switch"
        aria-checked={afterHours}
        onClick={() => setAfterHours((v) => !v)}
        className="relative overflow-hidden w-14 h-8 rounded-full bg-[#E1EEEC] border border-[#D9E6E3] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64]"
      >
        <SunlitShaft active={afterHours} />
        <span
          aria-hidden="true"
          className={`relative z-10 block w-6 h-6 rounded-full bg-[#166F64] transition-transform duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            afterHours ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
      <span className="text-sm font-medium text-[#132A26]">
        {afterHours ? 'After-Hours Key-Hold (05:30 AM)' : 'Daytime Studio Hours'}
      </span>
    </div>
  );
}
