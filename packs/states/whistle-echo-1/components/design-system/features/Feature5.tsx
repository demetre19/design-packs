/* Echo: Eucalyptus Droplet on interactive colour-coded microfibre zone buttons */
'use client';

import React, { useState } from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const ZONES = [
  {
    id: 'kitchen',
    zone: 'Zone 01 · Kitchens & Tea Points',
    cloth: 'Green Eucalyptus Cloth',
    protocol: 'Food-safe eucalyptus mist on benchtops, handles, and espresso counters.',
    color: '#166F64',
  },
  {
    id: 'desks',
    zone: 'Zone 02 · Workstations & Glass',
    cloth: 'Blue Fine-Weave Microfibre',
    protocol: 'Dry-sheen pass across timber desks, monitors, and meeting glass.',
    color: '#2A7A8C',
  },
  {
    id: 'clinical',
    zone: 'Zone 03 · Medical & Restrooms',
    cloth: 'Dedicated Clinical Cloth',
    protocol: 'Strictly isolated cloth cycle meeting ISO hygiene separation.',
    color: '#8C4A3E',
  },
] as const;

export function Feature5() {
  const [selectedId, setSelectedId] = useState<'kitchen' | 'desks' | 'clinical'>('kitchen');
  const activeZone = ZONES.find((z) => z.id === selectedId) ?? ZONES[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Eucalyptus Droplet on zone inspection selector buttons */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Annotated Microfibre System
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Inspect how colour-coded zones protect every surface.
          </h2>

          <div className="mt-6 space-y-2.5">
            {ZONES.map((zone) => {
              const isSelected = zone.id === selectedId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedId(zone.id)}
                  className={`group flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#166F64]/40 bg-[#F4F8F6]'
                      : 'border-[#E6ECEA] bg-white hover:bg-[#F7F9F8]'
                  }`}
                >
                  <span className="mt-0.5">
                    <EucalyptusDroplet active={isSelected} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#14201E]">{zone.zone}</p>
                    <p className="mt-0.5 text-xs text-[#526460]">{zone.cloth}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 lg:col-span-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 190"
            className="w-full rounded-xl border border-[#E6ECEA] bg-white"
          >
            <rect width="360" height="190" fill="#FFFFFF" />
            <rect
              x="24"
              y="26"
              width="94"
              height="138"
              rx="8"
              fill={selectedId === 'kitchen' ? '#166F64' : '#EBF1EF'}
              fillOpacity={selectedId === 'kitchen' ? 0.14 : 1}
              stroke={selectedId === 'kitchen' ? '#166F64' : '#DCE5E2'}
            />
            <rect
              x="133"
              y="26"
              width="94"
              height="138"
              rx="8"
              fill={selectedId === 'desks' ? '#2A7A8C' : '#EBF1EF'}
              fillOpacity={selectedId === 'desks' ? 0.14 : 1}
              stroke={selectedId === 'desks' ? '#166F64' : '#DCE5E2'}
            />
            <rect
              x="242"
              y="26"
              width="94"
              height="138"
              rx="8"
              fill={selectedId === 'clinical' ? '#8C4A3E' : '#EBF1EF'}
              fillOpacity={selectedId === 'clinical' ? 0.14 : 1}
              stroke={selectedId === 'clinical' ? '#166F64' : '#DCE5E2'}
            />
            <circle cx="71" cy="95" r="10" fill="#166F64" fillOpacity={selectedId === 'kitchen' ? 0.9 : 0.25} />
            <circle cx="180" cy="95" r="10" fill="#2A7A8C" fillOpacity={selectedId === 'desks' ? 0.9 : 0.25} />
            <circle cx="289" cy="95" r="10" fill="#8C4A3E" fillOpacity={selectedId === 'clinical' ? 0.9 : 0.25} />
          </svg>

          <div className="mt-4">
            <p className="text-xs font-medium text-[#166F64]">{activeZone.cloth}</p>
            <p className="mt-1 text-sm text-[#14201E]">{activeZone.protocol}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
