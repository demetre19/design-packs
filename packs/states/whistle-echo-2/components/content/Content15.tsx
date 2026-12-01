/* Artifact: The Zero-Contract Promise Sheet | Echo: 04 The 90-Day Calibration — open #166F64 margin ticks bracket the active notice flexibility rule | Interactions: Clicking any notice cadence calibrates schedule adjustment terms. */
'use client';

import { useState } from 'react';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Content15() {
  const options = [
    { label: 'Adjust Weekly Hours', rule: 'Scale visits up or down with 48 hours notice before roster lock.' },
    { label: 'Pause for Holiday Shutdown', rule: 'Zero standby retainers during Melbourne studio closures.' },
    { label: 'End Arrangement Anytime', rule: 'Simple written notice—zero exit penalties or roll-over clauses.' },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 flex flex-col lg:flex-row gap-8 items-center">
      {/* Artifact: The Zero-Contract Promise Sheet | Echo: 04 The 90-Day Calibration — open #166F64 margin ticks bracket the active notice flexibility rule | Interactions: Clicking any notice cadence calibrates schedule adjustment terms. */}
      <div className="lg:flex-[1.2] pl-6 border-l-2 border-[#166F64]">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Zero Lock-In Terms
        </span>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Confidence without 12-month handcuffs
        </h2>
        <p className="mt-3 text-sm leading-[1.6] text-[#4B6762]">
          {options[selected].rule}
        </p>
      </div>

      <div className="lg:flex-1 w-full space-y-2">
        {options.map((opt, idx) => {
          const active = idx === selected;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => setSelected(idx)}
              className={`group w-full rounded-2xl border border-[#E1ECE9] px-5 py-3.5 text-left text-sm font-semibold text-[#132A26] cursor-pointer transition-colors duration-[220ms] ${
                active ? 'bg-[#E9F3F1]' : 'bg-[#F6F9F8]'
              }`}
            >
              {active ? <CalibrationTicks active>{opt.label}</CalibrationTicks> : <span>{opt.label}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
