/* Artifact: After-Hours Request Slip | Echo: Microfibre Fold on tilted site note + Whistle Curve on cleaner resolution trail | Interactions: Switching recent site notes updates the before-dawn resolution status */
'use client';

import React, { useState } from 'react';
import { CheckCircle2, StickyNote } from 'lucide-react';
import { MicrofibreFoldCorner, WhistleCurveMark } from '../echo/EchoPrimitives';

const REQUEST_SLIPS = [
  {
    id: 'SLIP-409',
    from: 'Leanne H. · Annexa (South Melbourne)',
    request: 'Client workshop in Boardroom B tomorrow at 8:30 AM — please refresh glass and restock eucalyptus hand wash.',
    resolution: 'Boardroom glazing polished streak-free & spare biodegradable dispensers refilled at 06:40 AM.',
    turnaround: 'Actioned next morning',
  },
  {
    id: 'SLIP-412',
    from: 'Catherine J. · Cambridge University Press',
    request: 'Delivery crates left cardboard dust along Level 2 corridor carpet before Friday town hall.',
    resolution: 'Low-noise HEPA corridor vacuum + spot encapsulation mist completed before 07:15 AM.',
    turnaround: 'Cleared prior to arrival',
  },
  {
    id: 'SLIP-418',
    from: 'Practice Manager · Fitzroy Clinic',
    request: 'Extra consultation room added on Thursdays — extend amber clinical microfibre sweep to Suite 5.',
    resolution: 'Suite 5 added to dedicated cleaner checklist; Ivan updated 90-day scope with zero admin surcharge.',
    turnaround: 'Confirmed same day',
  },
] as const;

export function Content13() {
  const [slipIdx, setSlipIdx] = useState(0);
  const current = REQUEST_SLIPS[slipIdx] ?? REQUEST_SLIPS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 md:p-10">
      {/* Artifact: After-Hours Request Slip | Echo: Microfibre Fold on tactile desk note + Whistle Curve on resolution trail | Interactions: Switching request tabs rotates note cleanly flat and updates cleaner resolution */}
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
              <StickyNote className="h-3.5 w-3.5" aria-hidden="true" />
              ARTIFACT 13 · DIRECT SITE COMMUNICATION
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
              The After-Hours Request Slip
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {REQUEST_SLIPS.map((slip, i) => (
              <button
                key={slip.id}
                type="button"
                onClick={() => setSlipIdx(i)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  i === slipIdx
                    ? 'bg-[#166F64] text-white'
                    : 'border border-[#DCE5E2] bg-white text-[#526460] hover:text-[#14201E]'
                }`}
              >
                {slip.id}
              </button>
            ))}
          </div>
        </div>

        {/* Tilted desk slip layered above resolution log strip */}
        <div className="relative mt-8">
          <div className="group relative z-20 rotate-[0.6deg] overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-10 transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 md:p-8 md:pb-12">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526460]">
              <span className="font-semibold text-[#166F64]">{current.from}</span>
              <span className="tabular-nums">{current.id}</span>
            </div>
            <p className="mt-3 text-lg leading-relaxed font-medium text-[#14201E]">
              &ldquo;{current.request}&rdquo;
            </p>
            <MicrofibreFoldCorner />
          </div>

          <div className="group relative z-10 -mt-3 rounded-b-2xl border border-t-0 border-[#DCE5E2] bg-white/85 px-6 pt-7 pb-5 md:mx-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#166F64]"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#526460]">{current.resolution}</p>
              </div>
              <div className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#166F64]">
                <WhistleCurveMark />
                <span>{current.turnaround}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
