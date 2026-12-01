/* Artifact: Tree Nation Planting Ledger | Echo: Microfibre Sweep across hovered site ledger rows + Canopy Arch crowning hectare badge | Interactions: Hovering or focusing any ledger line reveals verified Tree Nation parcel coordinates */
'use client';

import React, { useState } from 'react';
import { Trees } from 'lucide-react';
import {
  CanopyArchCrown,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

const PARCELS = [
  {
    ref: 'TN-MEL-881',
    clientZone: 'South Melbourne Design Precinct',
    visits: '312 morning cleans',
    trees: '312 trees',
    project: 'Victorian & Tropical Reforestation Corridor (Site #04)',
    hectares: '0.24 ha equivalent',
  },
  {
    ref: 'TN-CBD-640',
    clientZone: 'Melbourne CBD Publishing & Legal Floors',
    visits: '520 nightly cleans',
    trees: '520 trees',
    project: 'Madagascar & Coastal Mangrove Restoration (Site #07)',
    hectares: '0.41 ha equivalent',
  },
  {
    ref: 'TN-FTZ-419',
    clientZone: 'Fitzroy & Richmond Medical Clinics',
    visits: '260 ISO visits',
    trees: '260 trees',
    project: 'Tanzania Agroforestry Canopy Belt (Site #09)',
    hectares: '0.19 ha equivalent',
  },
  {
    ref: 'TN-CUM-ALL',
    clientZone: 'All Whistle Clean Client Partners (2014–2026)',
    visits: '18,200+ completed cleans',
    trees: '18,200+ trees',
    project: 'Cumulative verified impact across 11 countries',
    hectares: '12.95 ha reforested',
  },
] as const;

export function Content5() {
  const [focusedRef, setFocusedRef] = useState<string>(PARCELS[3].ref);
  const active = PARCELS.find((p) => p.ref === focusedRef) ?? PARCELS[3];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Tree Nation Planting Ledger | Echo: Microfibre Sweep gliding across ledger lines + Canopy Arch on hectare badge | Interactions: Hovering or clicking any client row inspects its planting parcel */}
      <div className="flex flex-wrap items-start justify-between gap-6 pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 05 · VERIFIED REFORESTATION LEDGER
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Tree Nation Planting Ledger
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#526460]">
            One completed workplace clean automatically records one tree planted. Inspect a ledger
            line below to see how daily Melbourne visits translate into living canopy.
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] px-6 py-4">
          <CanopyArchCrown />
          <div className="flex items-center gap-2 text-xs font-medium text-[#166F64]">
            <Trees className="h-4 w-4" aria-hidden="true" />
            <span>Active Ledger Seal</span>
          </div>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-[#14201E]">
            {active.hectares}
          </p>
          <p className="mt-0.5 text-[11px] text-[#526460]">{active.project}</p>
        </div>
      </div>

      {/* Horizontal ruled ledger lines */}
      <div className="divide-y divide-[#E6ECEA] border-y border-[#DCE5E2]">
        {PARCELS.map((row) => {
          const isFocused = row.ref === focusedRef;
          return (
            <button
              key={row.ref}
              type="button"
              onMouseEnter={() => setFocusedRef(row.ref)}
              onFocus={() => setFocusedRef(row.ref)}
              onClick={() => setFocusedRef(row.ref)}
              className={`group relative flex w-full flex-col gap-2 overflow-hidden px-3 py-4 text-left transition-colors cursor-pointer sm:flex-row sm:items-center sm:justify-between ${
                isFocused ? 'bg-[#F4F8F6]/70' : 'hover:bg-[#F7F9F8]'
              }`}
            >
              <SweepSheenOverlay />
              <div className="relative z-10 flex min-w-0 items-center gap-3">
                <SweepTab />
                <span className="shrink-0 text-[11px] font-semibold tabular-nums text-[#166F64]">
                  {row.ref}
                </span>
                <span className="truncate text-sm font-semibold text-[#14201E]">
                  {row.clientZone}
                </span>
              </div>
              <div className="relative z-10 flex shrink-0 items-center gap-6 pl-5 text-xs sm:pl-0">
                <span className="tabular-nums text-[#526460]">{row.visits}</span>
                <span className="font-semibold tabular-nums text-[#166F64]">
                  {row.trees}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
