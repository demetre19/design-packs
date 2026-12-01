/* Echo: Canopy Arch crowning the interactive suburb-filtered workspace gallery */
'use client';

import React, { useState } from 'react';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

const SUBURB_PLATES = [
  { suburb: 'Melbourne CBD', type: 'Corporate Offices', detail: 'Collins St · 6 levels cleaned nightly' },
  { suburb: 'Collingwood', type: 'Creative Agencies', detail: 'Smith St · Timber & polished concrete' },
  { suburb: 'Hawthorn', type: 'Medical Clinics', detail: 'Burwood Rd · ISO Zone 1–3 sanitisation' },
  { suburb: 'Footscray', type: 'Early Learning', detail: 'Barkly St · Child-safe eucalyptus care' },
] as const;

export function Gallery2() {
  const [selected, setSelected] = useState<(typeof SUBURB_PLATES)[number]>(SUBURB_PLATES[0]);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch crowning the active suburb showcase plate */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Inner Melbourne Showcase
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Inspect spaces by precinct.
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUBURB_PLATES.map((plate) => (
            <button
              key={plate.suburb}
              type="button"
              onClick={() => setSelected(plate)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selected.suburb === plate.suburb
                  ? 'bg-[#166F64] text-white'
                  : 'border border-[#DCE5E2] bg-[#F7F9F8] text-[#526460] hover:text-[#14201E]'
              }`}
            >
              {plate.suburb}
            </button>
          ))}
        </div>
      </div>

      <div
        tabIndex={0}
        className="group relative mt-7 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-8 focus-visible:outline-2 focus-visible:outline-[#166F64]"
      >
        <CanopyArchCrown />
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 380 170"
              className="w-full rounded-xl border border-[#DCE5E2] bg-white"
            >
              <rect width="380" height="170" fill="#FFFFFF" />
              <path d="M0 132H380" stroke="#DCE5E2" />
              <rect x="28" y="24" width="150" height="108" rx="8" fill="#F4F8F6" stroke="#DCE5E2" />
              <rect x="198" y="24" width="154" height="108" rx="8" fill="#EBF3F0" stroke="#DCE5E2" />
              <path d="M54 24L26 132H96L124 24H54Z" fill="#166F64" fillOpacity="0.08" />
            </svg>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs font-medium text-[#166F64]">{selected.suburb}</p>
            <h3 className="mt-1.5 text-xl font-semibold text-[#14201E]">{selected.type}</h3>
            <p className="mt-2 text-sm text-[#526460]">{selected.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
