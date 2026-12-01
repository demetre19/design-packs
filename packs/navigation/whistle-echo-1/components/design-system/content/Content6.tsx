/* Artifact: Architectural Floorplan Sanitisation Blueprint | Echo: Eucalyptus Droplet on callout pins + Breath of Clearance on zone readout | Interactions: Clicking any room pin updates the cleaning cadence and cloth specification */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const ZONES = [
  {
    id: 'z-reception',
    pin: '01',
    room: 'Reception & Timber Joinery',
    x: '18%',
    y: '34%',
    cloth: 'Cobalt Blue · 1:20 Eucalyptus Mist',
    cadence: 'Every morning · 07:10 AM',
    detail: 'Fingerprint buff on entry glazing, timber desk edge polish, and welcome stone sweep.',
  },
  {
    id: 'z-workfloor',
    pin: '02',
    room: 'Open Studio Workfloor',
    x: '48%',
    y: '48%',
    cloth: 'Cobalt Blue · Dry Static Lift',
    cadence: 'Mon / Wed / Fri · 06:30 AM',
    detail: 'Monitor arms, task chairs, power-rail troughs, and HEPA low-noise floor vacuuming.',
  },
  {
    id: 'z-pantry',
    pin: '03',
    room: 'Kitchenette & Coffee Bar',
    x: '76%',
    y: '28%',
    cloth: 'Eucalyptus Green · Biodegradable Liner',
    cadence: 'Daily · 06:50 AM',
    detail: 'Espresso drip trays, tapware descaling, fridge seals, and compost caddy line-out.',
  },
  {
    id: 'z-restroom',
    pin: '04',
    room: 'End-of-Trip & Restrooms',
    x: '78%',
    y: '74%',
    cloth: 'Terracotta Red · Quarantined Hamper',
    cadence: 'Daily · 06:05 AM',
    detail: 'Strict red-zone fixture sanitisation, mirror squeegee pass, and eucalyptus air mist.',
  },
] as const;

export function Content6() {
  const [activeId, setActiveId] = useState<string>(ZONES[0].id);
  const current = ZONES.find((z) => z.id === activeId) ?? ZONES[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Architectural Floorplan Sanitisation Blueprint | Echo: Eucalyptus Droplet pins + Breath of Clearance action | Interactions: Selecting floor pins traces connector line and reveals room cleaning brief */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 06 · 420 SQM SOUTH MELBOURNE PLATE
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Floorplan Sanitisation Blueprint
          </h2>
        </div>

        <BreathButton href="#walkthrough">
          <span>Book Floor Walk-Through</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>

      {/* Relative architectural blueprint surface with absolute callout nodes */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5 md:p-8">
        <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#DCE5E2] bg-white sm:h-80">
          {/* Architectural SVG schematic walls */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 340"
            className="h-full w-full text-[#DCE5E2]"
            fill="none"
          >
            <rect x="24" y="24" width="752" height="292" rx="12" stroke="currentColor" strokeWidth="1.5" />
            <line x1="250" y1="24" x2="250" y2="230" stroke="currentColor" strokeWidth="1.5" />
            <line x1="530" y1="24" x2="530" y2="316" stroke="currentColor" strokeWidth="1.5" />
            <line x1="530" y1="175" x2="776" y2="175" stroke="currentColor" strokeWidth="1.5" />
            <path d="M250 230 H320" stroke="#166F64" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="5 5" />
            <rect x="44" y="44" width="140" height="44" rx="6" fill="#F4F8F6" stroke="currentColor" />
            <rect x="288" y="88" width="204" height="142" rx="8" fill="#F7F9F8" stroke="currentColor" />
          </svg>

          {/* Absolute callout pins */}
          {ZONES.map((zone) => {
            const selected = zone.id === activeId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveId(zone.id)}
                style={{ left: zone.x, top: zone.y }}
                aria-pressed={selected}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                  selected
                    ? 'z-20 border-[#166F64] bg-[#166F64] text-white shadow-[0_6px_18px_rgba(22,111,100,0.22)]'
                    : 'z-10 border-[#DCE5E2] bg-white text-[#14201E] hover:border-[#166F64]'
                }`}
              >
                <EucalyptusDroplet active={selected} />
                <span className="tabular-nums">{zone.pin}</span>
                <span className="hidden md:inline">{zone.room.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Zone detail strip anchored beneath blueprint */}
        <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-[#DCE5E2] bg-white p-5 md:flex-row md:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[#166F64]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Zone {current.pin}</span>
              <span aria-hidden="true">·</span>
              <span>{current.cadence}</span>
            </div>
            <h3 className="mt-1 text-lg font-semibold text-[#14201E]">{current.room}</h3>
            <p className="mt-1 text-sm text-[#526460]">{current.detail}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-[#E6ECEA] bg-[#F7F9F8] px-4 py-3 text-xs">
            <p className="text-[#526460]">Assigned Cloth</p>
            <p className="mt-0.5 font-semibold text-[#14201E]">{current.cloth}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
