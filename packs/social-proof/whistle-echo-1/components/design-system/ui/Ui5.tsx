/* Mechanism: Pre-Dawn Keyholder Disarm Latch Toggle | Interaction: Latch glides laterally along keyholder rail changing building status between Armed and Morning Cleared | Duration: 220ms */
'use client';

import React, { useState } from 'react';
import { KeyRound, Lock } from 'lucide-react';

export function Ui5() {
  const [disarmed, setDisarmed] = useState(true);

  return (
    <div className="inline-flex flex-wrap items-center gap-4 rounded-2xl border border-[#DCE5E2] bg-white p-4">
      {/* Mechanism: Pre-Dawn Keyholder Disarm Latch Toggle | Interaction: Latch slides laterally across 220ms track | Duration: 220ms */}
      <button
        type="button"
        role="switch"
        aria-checked={disarmed}
        aria-label="Pre-dawn keyholder access latch"
        onClick={() => setDisarmed((d) => !d)}
        className={`relative inline-flex h-9 w-20 items-center rounded-xl border p-1 transition-colors duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64] ${
          disarmed
            ? 'border-[#166F64] bg-[#E6F0EC]'
            : 'border-[#DCE5E2] bg-[#F7F9F8]'
        }`}
      >
        <span
          className={`flex h-7 w-9 items-center justify-center rounded-lg transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            disarmed
              ? 'translate-x-9 bg-[#166F64] text-white'
              : 'translate-x-0 bg-white text-[#526460] border border-[#DCE5E2]'
          }`}
        >
          {disarmed ? (
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      <div className="text-xs">
        <p className="font-semibold text-[#14201E]">
          {disarmed ? '05:45 AM Keyholder Active' : '07:45 AM Alarm Re-Armed'}
        </p>
        <p className="text-[#526460]">Police-checked access log · Market St</p>
      </div>
    </div>
  );
}
