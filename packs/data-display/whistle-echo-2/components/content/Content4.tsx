/* Artifact: The Eucalyptus Dilution Sheet | Echo: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms across dilution ratios | Interactions: Selecting a strength updates surface usage and dwell time. */
'use client';

import { useState } from 'react';
import { Droplets } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Content4() {
  const formulas = [
    {
      id: 'daily',
      ratio: '1 : 20',
      label: 'Daily Mist',
      surface: 'Timber desks, reception counters & acoustic panels',
      dwell: 'Wipe dry immediately',
    },
    {
      id: 'sanitise',
      ratio: '1 : 10',
      label: 'High-Touch Sanitise',
      surface: 'Door handles, lift buttons, childcare toys & kitchen benches',
      dwell: '60-second contact dwell',
    },
    {
      id: 'spot',
      ratio: '1 : 4',
      label: 'Adhesive & Deep Spot',
      surface: 'End-of-lease scuff marks, stainless rangehoods & tile grout',
      dwell: '2-minute botanical lift',
    },
  ];
  const [activeId, setActiveId] = useState('daily');
  const active = formulas.find((f) => f.id === activeId) ?? formulas[0];

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Eucalyptus Dilution Sheet | Echo: 02 The Eucalyptus Plume — translucent top-right botanical meniscus blooms across dilution ratios | Interactions: Selecting a strength updates surface usage and dwell time. */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Droplets className="w-5 h-5 text-[#166F64]" />
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            The Eucalyptus Dilution Sheet
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {formulas.map((f) => {
            const isSelected = f.id === activeId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveId(f.id)}
                className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] px-4 py-2 text-xs font-semibold text-[#132A26] cursor-pointer tabular-nums"
              >
                <EucalyptusPlume active={isSelected} />
                <span className="relative z-10">
                  {f.ratio} · {f.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="group relative overflow-hidden mt-8 rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <EucalyptusPlume />
        <div className="relative z-10">
          <p className="text-4xl font-semibold text-[#166F64] tabular-nums">{active.ratio}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
            Australian Eucalyptus Concentrate : Filtered Water
          </p>
        </div>
        <div className="relative z-10 max-w-md space-y-1.5 text-sm">
          <p className="font-semibold text-[#132A26]">{active.surface}</p>
          <p className="text-[#4B6762]">Application dwell: {active.dwell}</p>
        </div>
      </div>
    </section>
  );
}
