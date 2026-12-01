/* Artifact: Childcare Mat & Toy Protocol | Echo: Eucalyptus Droplet on stepped timed surfaces + Microfibre Fold on educator sign-off card | Interactions: Hovering or tapping stepped intervals inspects child-safe drying clearance */
'use client';

import React, { useState } from 'react';
import { Baby, Sparkles } from 'lucide-react';
import { EucalyptusDroplet, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const CASCADE_STEPS = [
  {
    step: '01 · 06:15 AM',
    title: 'Timber Block & Sensory Shelf Wipe',
    formula: 'Amber clinical cloth + botanical eucalyptus rinse',
    offset: 'md:ml-0',
  },
  {
    step: '02 · 06:35 AM',
    title: 'Vinyl Nap-Mat & Cushion Mist',
    formula: 'Zero-quat biodegradable spray · Dries in 4 minutes',
    offset: 'md:ml-10',
  },
  {
    step: '03 · 06:55 AM',
    title: 'Kitchenette High-Chair & Bottle Station',
    formula: 'Green pantry microfibre · Food-contact safe finish',
    offset: 'md:ml-20',
  },
  {
    step: '04 · 07:15 AM',
    title: 'Zero-Residue Floor Buff Before Drop-Off',
    formula: 'Children walk barefoot on chemical-free timber & lino',
    offset: 'md:ml-28',
  },
] as const;

export function Content12() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Childcare Mat & Toy Protocol | Echo: Eucalyptus Droplet markers on cascade + Microfibre Fold on educator safety card | Interactions: Selecting any stepped cascade item highlights child-safe clearance */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E6ECEA] pb-6 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
            <Baby className="h-3.5 w-3.5" aria-hidden="true" />
            ARTIFACT 12 · EARLY LEARNING EDUCATOR BRIEFING
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Childcare Mat &amp; Toy Protocol
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-[#526460]">
          Every educator team across Richmond, Footscray, and Hawthorn receives clear WWCC
          clearances and 100% earth-safe eucalyptus blends.
        </p>
      </div>

      {/* Stepped diagonal cascade */}
      <div className="mt-8 space-y-3.5">
        {CASCADE_STEPS.map((item, i) => {
          const active = i === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(i)}
              className={`group flex w-full max-w-2xl items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors cursor-pointer ${item.offset} ${
                active
                  ? 'border-[#166F64] bg-[#F4F8F6]'
                  : 'border-[#DCE5E2] bg-white hover:border-[#166F64]/45'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <EucalyptusDroplet active={active} />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tabular-nums text-[#166F64]">
                    {item.step}
                  </p>
                  <p className="text-sm font-semibold text-[#14201E]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#526460]">{item.formula}</p>
                </div>
              </div>
              <Sparkles
                className={`h-4 w-4 shrink-0 transition-opacity ${
                  active ? 'text-[#166F64] opacity-100' : 'text-[#526460] opacity-30'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Educator summary sheet with Microfibre Fold */}
      <div className="group relative mt-7 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-5 pb-8 md:ml-28 md:max-w-2xl">
        <p className="text-xs font-semibold text-[#166F64]">
          Educator Drop-Off Ready · Step 0{activeStep + 1} Verified
        </p>
        <p className="mt-1 text-sm text-[#14201E]">
          {CASCADE_STEPS[activeStep].title} completed prior to 7:30 AM centre opening with zero
          synthetic fragrance residue.
        </p>
        <MicrofibreFoldCorner />
      </div>
    </section>
  );
}
