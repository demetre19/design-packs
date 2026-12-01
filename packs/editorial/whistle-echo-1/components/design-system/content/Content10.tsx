/* Artifact: Suburb Dispatch Manifest | Echo: Whistle Curve connecting active corridor stop + Breath of Clearance on suburb call | Interactions: Selecting any Melbourne suburb station reveals morning team dispatch window */
'use client';

import React, { useState } from 'react';
import { MapPin, PhoneCall } from 'lucide-react';
import { BreathButton, WhistleCurveMark } from '../echo/EchoPrimitives';

const ROUTE_STOPS = [
  { suburb: 'Truganina HQ', window: '05:00 AM', lead: 'Dispatch & Laundry Hub', note: 'Colour hampers & fresh 90% eucalyptus mixes loaded.' },
  { suburb: 'Footscray', window: '05:35 AM', lead: 'Liam K. · West Run', note: 'Early-learning & medical clinic openings.' },
  { suburb: 'Melbourne CBD', window: '06:00 AM', lead: 'Ivan R. · CBD Corridor', note: 'Collins St offices, publishing houses & glass.' },
  { suburb: 'South Melbourne', window: '06:20 AM', lead: 'Market St Office Team', note: 'Design studios, agencies & 80 Market St base.' },
  { suburb: 'Fitzroy & Collingwood', window: '06:45 AM', lead: 'Maya T. · North-East', note: 'Dental surgeries, GP clinics & creative lofts.' },
  { suburb: 'Richmond & Hawthorn', window: '07:10 AM', lead: 'Sofia N. · Yarra Run', note: 'Commercial showrooms, carpets & childcare centres.' },
] as const;

export function Content10() {
  const [activeSuburb, setActiveSuburb] = useState<string>(ROUTE_STOPS[3].suburb);
  const current = ROUTE_STOPS.find((r) => r.suburb === activeSuburb) ?? ROUTE_STOPS[3];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Suburb Dispatch Manifest | Echo: Whistle Curve along stepped dispatch corridor + Breath of Clearance on phone dispatch | Interactions: Selecting any alternating station updates the manifest slip */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6ECEA] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 10 · MORNING CORRIDOR MANIFEST
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Suburb Dispatch Manifest
          </h2>
        </div>

        <BreathButton href="tel:0370032223">
          <PhoneCall className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
          <span>Check Suburb Window · (03) 7003 2223</span>
        </BreathButton>
      </div>

      {/* Drawn horizontal corridor ribbon with alternating staggered stops */}
      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-1/2 right-4 left-4 h-px -translate-y-1/2 bg-[#DCE5E2]"
        />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {ROUTE_STOPS.map((stop, idx) => {
            const active = stop.suburb === activeSuburb;
            const stagger = idx % 2 === 0 ? 'lg:-translate-y-6' : 'lg:translate-y-6';
            return (
              <button
                key={stop.suburb}
                type="button"
                onClick={() => setActiveSuburb(stop.suburb)}
                className={`group relative z-10 flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer lg:flex-col lg:items-start ${stagger} ${
                  active
                    ? 'border-[#166F64] bg-[#F4F8F6] shadow-[0_6px_16px_rgba(22,111,100,0.08)]'
                    : 'border-[#DCE5E2] bg-white hover:border-[#166F64]/45'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold tabular-nums text-[#166F64]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{stop.window}</span>
                </div>
                <p className="text-xs font-semibold text-[#14201E]">{stop.suburb}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-[#166F64]">
            {current.lead} · {current.window}
          </p>
          <p className="mt-1 text-base font-semibold text-[#14201E]">{current.suburb}</p>
          <p className="mt-0.5 text-sm text-[#526460]">{current.note}</p>
        </div>
        <div className="group inline-flex shrink-0 items-center gap-2 text-xs font-medium text-[#166F64]">
          <WhistleCurveMark />
          <span>Also servicing Southbank, Abbotsford &amp; Docklands</span>
        </div>
      </div>
    </section>
  );
}
