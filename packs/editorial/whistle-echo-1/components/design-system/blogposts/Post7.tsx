/* Artifact: Truganina Thermal Quarantine Technical Bulletin | Echo: Microfibre Sweep across thermal wash table rows | Interactions: Switching wash batch cycles highlights exact water temperature and hamper colour rules */
'use client';

import React, { useState } from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

const CYCLES = [
  { zone: 'Cobalt Blue', use: 'Desks & Glass', temp: '60°C', rinse: 'Neutral Eucalyptus' },
  { zone: 'Eucalyptus Green', use: 'Kitchens & Coffee', temp: '65°C', rinse: 'Food-Safe Enzymatic' },
  { zone: 'Amber Clinical', use: 'Medical & Childcare', temp: '75°C', rinse: 'ISO Botanical Thermal' },
  { zone: 'Terracotta Red', use: 'Restrooms', temp: '80°C', rinse: 'Quarantined Drum' },
] as const;

export function Post7() {
  const [selectedZone, setSelectedZone] = useState<string>('Amber Clinical');

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Truganina Thermal Quarantine Technical Bulletin | Echo: Microfibre Sweep | Interactions: Selecting any wash cycle row inspects isolated temperature tolerances */}
      <header className="border-b border-[#E6ECEA] pb-6">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          TECHNICAL BULLETIN · WCA-ED-034 · TRUGANINA HQ
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          Inside the Truganina Laundry Hub: Quarantining Four-Colour Microfibre Loads
        </h2>
        <p className="mt-2 text-xs text-[#526460]">
          Authored by Maya T. · 10 Nov 2024 · 5 min read
        </p>
      </header>

      <div className="mt-7 space-y-4 text-sm leading-[1.78] text-[#526460]">
        <p>{LONGFORM_PARAGRAPHS.medicalProtocol[0]}</p>
        <p>{LONGFORM_PARAGRAPHS.medicalProtocol[1]}</p>
      </div>

      {/* Interactive thermal specification table */}
      <div className="my-8 rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5">
        <p className="mb-3 text-xs font-semibold text-[#166F64]">
          TABLE 01 · TRUGANINA THERMAL BATCH SEPARATION (TAP ROW TO INSPECT)
        </p>
        <div className="space-y-2">
          {CYCLES.map((c) => {
            const active = c.zone === selectedZone;
            return (
              <button
                key={c.zone}
                type="button"
                onClick={() => setSelectedZone(c.zone)}
                className={`group relative flex w-full flex-wrap items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3 text-left text-xs transition-colors cursor-pointer ${
                  active ? 'border-[#166F64] bg-white' : 'border-[#DCE5E2] bg-white/80'
                }`}
              >
                <SweepSheenOverlay />
                <span className="relative z-10 inline-flex items-center gap-2.5 font-semibold text-[#14201E]">
                  <SweepTab />
                  {c.zone}
                </span>
                <span className="relative z-10 text-[#526460]">{c.use}</span>
                <span className="relative z-10 font-semibold tabular-nums text-[#166F64]">
                  {c.temp} · {c.rinse}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 text-sm leading-[1.78] text-[#526460]">
        <p>{LONGFORM_PARAGRAPHS.medicalProtocol[2]}</p>
        <p>{LONGFORM_PARAGRAPHS.medicalProtocol[3]}</p>
        <p>{LONGFORM_PARAGRAPHS.medicalProtocol[4]}</p>
      </div>

      <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[#E6ECEA] pt-5 text-xs text-[#526460]">
        <span>Verified across Fitzroy, Carlton, and Hawthorn medical clinics</span>
        <a href="#medical" className="font-semibold text-[#166F64] hover:underline">
          View ISO Clinic Scope →
        </a>
      </footer>
    </article>
  );
}
