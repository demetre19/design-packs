/* Artifact: Colour-Coded Microfibre Rack Specification | Echo: Microfibre Fold on swatch corners + Microfibre Sweep on zone rows | Interactions: Clicking any cloth swatch highlights its isolation protocol and draws the zone rule */
'use client';

import React, { useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import {
  MicrofibreFoldCorner,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

const CLOTHS = [
  {
    code: 'ZONE-BLU',
    colourName: 'Cobalt Blue',
    swatchBg: 'bg-[#E6EFF5] border-[#B6CEDE] text-[#1E4E68]',
    zone: 'Desks, Reception & Partition Glass',
    dilution: '90% Eucalyptus Mist · 1:20',
    washCycle: '60°C separate drum · Truganina laundry',
    note: 'Never crosses pantry thresholds; leaves zero synthetic film on timber or monitor arms.',
  },
  {
    code: 'ZONE-GRN',
    colourName: 'Eucalyptus Green',
    swatchBg: 'bg-[#E6F0EC] border-[#A7CCC0] text-[#166F64]',
    zone: 'Kitchenettes, Coffee Bars & Food Prep',
    dilution: 'Food-Safe Plant Surfactant · Neutral pH',
    washCycle: '65°C enzymatic rinse · Sealed green hamper',
    note: 'Paired with biodegradable bin liners so breakrooms stay crisp without bleach odour.',
  },
  {
    code: 'ZONE-YLW',
    colourName: 'Amber Clinical',
    swatchBg: 'bg-[#FBF3DF] border-[#E3CFA0] text-[#785912]',
    zone: 'Medical Treatment Rooms & Play Mats',
    dilution: 'ISO-Compliant Hospital-Grade Botanical',
    washCycle: '75°C thermal cycle · Batch tracked',
    note: 'Dedicated to GP consult beds, dental cabinetry, and early-learning reading mats.',
  },
  {
    code: 'ZONE-RED',
    colourName: 'Terracotta Red',
    swatchBg: 'bg-[#F8EAE8] border-[#DFB9B3] text-[#7F2D25]',
    zone: 'Restrooms & Sanitary Fixtures',
    dilution: 'High-Eucalyptus Descaler · Non-Quat',
    washCycle: '80°C quarantine wash · Red sealed bag',
    note: 'Strictly quarantined from all office and kitchen hampers on every Melbourne site.',
  },
] as const;

export function Content1() {
  const [selectedCode, setSelectedCode] = useState<string>(CLOTHS[1].code);
  const active = CLOTHS.find((c) => c.code === selectedCode) ?? CLOTHS[1];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Colour-Coded Microfibre Rack Specification | Echo: Microfibre Fold on swatches + Microfibre Sweep on zone rows | Interactions: Selecting any overlapping cloth swatch updates the rack dossier */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-[1.35]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6ECEA] pb-4">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
                ARTIFACT 01 · TEXTILE ISOLATION SPEC
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
                The Colour-Coded Cloth Rack
              </h2>
            </div>
            <span className="text-xs font-medium tabular-nums text-[#526460]">
              DOC REF · WCA-MF-04
            </span>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#526460]">
            Every cleaner trolley arrives pre-sorted with sealed colour hampers. Touch a folded cloth
            from the rail to inspect its dilution formula and Truganina laundry quarantine protocol.
          </p>

          {/* Overlapping hanging cloth swatches (non-grid composition) */}
          <div className="mt-7 flex flex-wrap items-end gap-3 sm:flex-nowrap sm:gap-0">
            {CLOTHS.map((cloth, index) => {
              const isSelected = cloth.code === selectedCode;
              const tiltClass =
                index % 2 === 0 ? '-rotate-[1.2deg]' : 'rotate-[1deg]';
              return (
                <button
                  key={cloth.code}
                  type="button"
                  onClick={() => setSelectedCode(cloth.code)}
                  aria-pressed={isSelected}
                  className={`group relative flex min-w-0 w-full sm:w-1/4 flex-col justify-between overflow-hidden rounded-2xl border p-4 pb-8 text-left transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#166F64] ${
                    index > 0 ? 'sm:-ml-3' : ''
                  } ${
                    isSelected
                      ? 'z-20 -translate-y-2 rotate-0 border-[#166F64] bg-white shadow-[0_10px_24px_rgba(20,32,30,0.08)]'
                      : `z-10 ${tiltClass} border-[#DCE5E2] bg-[#F7F9F8] hover:z-20 hover:-translate-y-1 hover:rotate-0`
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-lg border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${cloth.swatchBg}`}
                    >
                      {cloth.code}
                    </span>
                    <p className="mt-3 text-sm font-semibold text-[#14201E]">
                      {cloth.colourName}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#526460]">
                      {cloth.zone}
                    </p>
                  </div>
                  <MicrofibreFoldCorner />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right rail ledger */}
        <aside className="min-w-0 flex-[0.75] rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-6">
          <div className="flex items-center justify-between text-xs text-[#166F64]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Active Rail Assignment
            </span>
            <span className="tabular-nums font-medium">{active.code}</span>
          </div>

          <h3 className="mt-3 text-lg font-semibold text-[#14201E]">{active.zone}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#526460]">{active.note}</p>

          <div className="mt-5 space-y-2.5">
            {[
              { label: 'Surface Formula', value: active.dilution },
              { label: 'Laundry Protocol', value: active.washCycle },
              { label: 'Audit Verification', value: 'Checked at 60–90 day walkthrough' },
            ].map((row) => (
              <div
                key={row.label}
                tabIndex={0}
                className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5 focus-visible:outline-2 focus-visible:outline-[#166F64]"
              >
                <SweepSheenOverlay />
                <SweepTab />
                <div className="relative z-10 min-w-0">
                  <p className="text-[11px] font-medium text-[#526460]">{row.label}</p>
                  <p className="truncate text-xs font-semibold text-[#14201E]">
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-[#DCE5E2] pt-4 text-xs text-[#526460]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#166F64]" aria-hidden="true" />
            <span>Zero cross-contamination between pantry and clinical zones.</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
