/* Mechanism: Dual Whistle Clean Button Family (Primary Breath of Clearance + Secondary Whistle Curve) | Interaction: Corner brackets part 4px on primary; double breeze curve glides 4px forward on secondary | Duration: 220ms */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BreathButton, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Ui3() {
  const [booked, setBooked] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#DCE5E2] bg-white p-5">
      {/* Mechanism: Dual Button Family (Primary Breath of Clearance + Secondary Whistle Curve) | Interaction: Primary opens brackets; Secondary glides harmonic curve | Duration: 220ms */}
      <BreathButton onClick={() => setBooked((b) => !b)}>
        {booked ? (
          <>
            <Check className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            <span>Walk-Through Noted</span>
          </>
        ) : (
          <>
            <span>Book 10-Min Call</span>
            <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
          </>
        )}
      </BreathButton>

      <a
        href="tel:0380073133"
        className="group inline-flex items-center gap-2.5 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-4 py-2.5 text-sm font-medium text-[#14201E] transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#166F64] hover:text-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
      >
        <span>Call (03) 8007 3133</span>
        <WhistleCurveMark />
      </a>
    </div>
  );
}
