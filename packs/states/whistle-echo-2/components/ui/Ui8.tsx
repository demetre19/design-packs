/* Mechanism: Calibrated Quote Stepper | Interaction: 04 The 90-Day Calibration — open #166F64 margin ticks bracket the active walkthrough step | Duration: 260ms */
'use client';

import { useState } from 'react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Ui8() {
  const steps = ['01 Form', '02 Call', '03 Walkthrough', '04 Quote'];
  const [step, setStep] = useState(0);

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-1.5">
      {/* Mechanism: Calibrated Quote Stepper | Interaction: 04 The 90-Day Calibration — open #166F64 margin ticks bracket the active walkthrough step | Duration: 260ms */}
      {steps.map((label, i) => {
        const active = i === step;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className={`group rounded-xl px-3.5 py-2 text-xs font-semibold text-[#132A26] cursor-pointer tabular-nums whitespace-nowrap transition-colors duration-[220ms] ${
              active ? 'bg-white' : 'bg-transparent'
            }`}
          >
            {active ? <CalibrationTicks active>{label}</CalibrationTicks> : <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
