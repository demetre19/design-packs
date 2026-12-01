/* Mechanism: Morning Clean Sequence Stepper Pagination | Interaction: Prev/Next controls step through 4 onboarding milestones while Eucalyptus Droplets track position | Duration: 240ms */
'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const STEPS = [
  '01 · Short Enquiry (2 min)',
  '02 · Discovery Call (10 min)',
  '03 · On-Site Walk-Through',
  '04 · Tailored Quote (24 hrs)',
] as const;

export function Ui7() {
  const [step, setStep] = useState(0);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DCE5E2] bg-white px-5 py-3.5">
      {/* Mechanism: Morning Clean Sequence Stepper Pagination | Interaction: Steps linearly through onboarding milestones with droplet markers | Duration: 240ms */}
      <button
        type="button"
        onClick={() => setStep((s) => Math.max(0, s - 1))}
        disabled={step === 0}
        aria-label="Previous onboarding step"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5E2] text-[#14201E] transition-colors hover:border-[#166F64] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <div className="flex flex-col items-center gap-1.5">
        <p className="text-xs font-semibold tabular-nums text-[#14201E]">
          {STEPS[step]}
        </p>
        <div className="flex items-center gap-1.5">
          {STEPS.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(i)}
              aria-label={label}
              className="group cursor-pointer p-0.5"
            >
              <EucalyptusDroplet active={i === step} />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
        disabled={step === STEPS.length - 1}
        aria-label="Next onboarding step"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5E2] text-[#14201E] transition-colors hover:border-[#166F64] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
      >
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
