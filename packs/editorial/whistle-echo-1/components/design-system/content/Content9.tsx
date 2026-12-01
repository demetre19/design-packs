/* Artifact: End-of-Lease Handover Checklist | Echo: Microfibre Sweep across inspected rows + Eucalyptus Droplet completion indicator | Interactions: Toggling checklist items recalculates the live bond-readiness score */
'use client';

import React, { useState } from 'react';
import { Check, ClipboardList } from 'lucide-react';
import {
  EucalyptusDroplet,
  SweepSheenOverlay,
} from '../echo/EchoPrimitives';

const HANDOVER_ITEMS = [
  { id: 'h1', label: 'Skirting boards, light switches & door architraves', zone: 'Joinery' },
  { id: 'h2', label: 'Oven cavity, rangehood filters & pantry shelving', zone: 'Kitchen' },
  { id: 'h3', label: 'Window tracks, sliding sills & interior atrium glass', zone: 'Glazing' },
  { id: 'h4', label: 'Hot-water carpet steam extraction & odour lift', zone: 'Flooring' },
  { id: 'h5', label: 'Exhaust fans, grout lines & chrome descaling', zone: 'Wet Areas' },
] as const;

export function Content9() {
  const [checkedIds, setCheckedIds] = useState<string[]>(['h1', 'h2', 'h3', 'h4']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progress = Math.round((checkedIds.length / HANDOVER_ITEMS.length) * 100);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: End-of-Lease Handover Checklist | Echo: Microfibre Sweep along inspected rows + Eucalyptus Droplet status beads | Interactions: Clicking any line toggles property-manager sign-off readiness */}
      <div className="relative mx-auto max-w-3xl rounded-2xl border border-[#DCE5E2] bg-white p-6 md:p-9">
        {/* Floating readiness tally badge */}
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#166F64]/25 bg-[#F4F8F6] px-4 py-3 md:absolute md:-top-5 md:-right-5 md:mb-0 md:flex-col md:items-end md:px-5 md:py-4 md:shadow-[0_10px_24px_rgba(20,32,30,0.06)]">
          <span className="text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
            BOND SIGN-OFF
          </span>
          <span className="text-2xl font-semibold tabular-nums text-[#14201E]">
            {progress}%
          </span>
        </div>

        <div className="border-b border-[#E6ECEA] pb-5 md:pr-32">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-[#166F64]">
            <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
            ARTIFACT 09 · PROPERTY MANAGER INSPECTION CLIPBOARD
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The End-of-Lease Handover Checklist
          </h2>
          <p className="mt-2 text-sm text-[#526460]">
            Built for commercial tenancy exits and Melbourne residential bond returns—tap lines
            to verify final inspection sign-off.
          </p>
        </div>

        <div className="mt-5 space-y-2.5">
          {HANDOVER_ITEMS.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={done}
                className={`group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                  done
                    ? 'border-[#166F64]/35 bg-[#F4F8F6]'
                    : 'border-[#E6ECEA] bg-white hover:border-[#166F64]/35'
                }`}
              >
                <SweepSheenOverlay />
                <div className="relative z-10 flex min-w-0 items-center gap-3">
                  <EucalyptusDroplet active={done} />
                  <span
                    className={`text-sm font-medium ${
                      done ? 'text-[#14201E]' : 'text-[#526460]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <div className="relative z-10 flex shrink-0 items-center gap-2.5">
                  <span className="hidden text-[11px] font-medium text-[#526460] sm:inline">
                    {item.zone}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      done
                        ? 'border-[#166F64] bg-[#166F64] text-white'
                        : 'border-[#DCE5E2] bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
