/* Artifact: Eucalyptus Dilution Formulary Sheet | Echo: Canopy Arch on active ratio header + Eucalyptus Droplet on batch lines | Interactions: Selecting batch cards switches the apothecary concentration ratio */
'use client';

import React, { useState } from 'react';
import { Droplets, FlaskConical } from 'lucide-react';
import { CanopyArchCrown, EucalyptusDroplet } from '../echo/EchoPrimitives';

const FORMULAS = [
  {
    id: 'euc-daily',
    batch: 'BATCH-90E',
    name: 'Morning Bench & Timber Mist',
    ratio: '90% Australian Eucalyptus Oil',
    ph: 'pH 7.1',
    surfaces: 'Timber desks, boardroom joinery, acoustic panels, elevator surrounds',
    note: 'Lifts skin oils and coffee marks while leaving a crisp Tasmanian blue-gum aroma that clears by 8:30 AM.',
  },
  {
    id: 'euc-child',
    batch: 'BATCH-08C',
    name: 'Early Learning & Toy Sanitiser',
    ratio: '100% Plant-Derived · Zero Quats',
    ph: 'pH 6.8',
    surfaces: 'Childcare nap mats, timber blocks, high-chair trays, reading rugs',
    note: 'Biodegradable within 14 days; dries completely residue-free so little hands never contact synthetic fragrances.',
  },
  {
    id: 'euc-clinic',
    batch: 'BATCH-14M',
    name: 'ISO Medical Room Neutraliser',
    ratio: 'Botanical Hospital-Grade Blend',
    ph: 'pH 7.3',
    surfaces: 'GP reception counters, dental stools, stainless trolleys, waiting chairs',
    note: 'Validated for inner-Melbourne medical practices alongside strict colour-coded microfibre dwell times.',
  },
  {
    id: 'euc-steam',
    batch: 'BATCH-22S',
    name: 'Carpet & Fibre Rinse Extract',
    ratio: 'Low-Foam Citrus & Eucalyptus',
    ph: 'pH 7.0',
    surfaces: 'Commercial carpet tiles, meeting-room wool rugs, corridor runners',
    note: 'Re-suspends embedded CBD soot without soapy stiffness so carpet fibres dry soft in under four hours.',
  },
] as const;

export function Content2() {
  const [activeId, setActiveId] = useState<string>(FORMULAS[0].id);
  const current = FORMULAS.find((f) => f.id === activeId) ?? FORMULAS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 md:p-10">
      {/* Artifact: Eucalyptus Dilution Formulary Sheet | Echo: Canopy Arch crowning the active concentration seal + Eucalyptus Droplet on batch entries | Interactions: Clicking any batch row updates the sunlit formulary plate */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5E2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 02 · TRUGANINA SUPPLY APOTHECARY
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Eucalyptus Dilution Formulary
          </h2>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white px-5 py-3.5 text-right">
          <CanopyArchCrown />
          <p className="text-[11px] font-medium text-[#526460]">Active Specification</p>
          <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#166F64]">
            {current.ratio} · {current.ph}
          </p>
        </div>
      </div>

      {/* Multi-column editorial formulary sheet */}
      <div className="mt-8 gap-8 md:columns-2">
        <div className="mb-6 break-inside-avoid rounded-2xl border border-[#DCE5E2] bg-white p-6">
          <div className="flex items-center justify-between text-xs text-[#526460]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#166F64]">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              {current.batch}
            </span>
            <span className="tabular-nums">{current.ph}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
            {current.name}
          </h3>
          <p className="mt-3 text-sm leading-[1.65] text-[#526460]">{current.note}</p>
          <div className="mt-5 border-t border-[#E6ECEA] pt-4">
            <p className="text-[11px] font-medium tracking-[0.04em] text-[#526460]">
              APPROVED SUBSTRATES
            </p>
            <p className="mt-1 text-xs font-medium text-[#14201E]">{current.surfaces}</p>
          </div>
        </div>

        <div className="break-inside-avoid space-y-2.5">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.04em] text-[#14201E]">
            <Droplets className="h-3.5 w-3.5 text-[#166F64]" aria-hidden="true" />
            Select Formulations Used Across Melbourne Sites
          </p>
          {FORMULAS.map((item) => {
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64] ${
                  selected
                    ? 'border-[#166F64] bg-white'
                    : 'border-[#DCE5E2] bg-white/75 hover:border-[#166F64]/50 hover:bg-white'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <EucalyptusDroplet active={selected} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#14201E]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#526460]">{item.ratio}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium tabular-nums text-[#166F64]">
                  {item.batch}
                </span>
              </button>
            );
          })}

          <p className="pt-2 text-xs leading-relaxed text-[#526460]">
            Safety Data Sheets accompany every Truganina onboarding pack alongside 100%
            biodegradable bin liners.
          </p>
        </div>
      </div>
    </section>
  );
}
