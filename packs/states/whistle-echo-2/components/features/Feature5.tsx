/* Echo: 05 The Sunlit Threshold — 18-degree morning light shaft crosses the active studio schematic zone. */
'use client';

import { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Feature5() {
  const zones = [
    {
      id: 'glazing',
      code: 'Zone A',
      title: 'Entry Glass & Reception',
      spec: 'Distilled water + vinegar polish · Fingerprint removal on push-plates',
      frequency: 'Every visit',
    },
    {
      id: 'workstations',
      code: 'Zone B',
      title: 'Timber Desks & Monitors',
      spec: 'pH-neutral castile mist · Microfibre dry buff without silicones',
      frequency: 'Every visit',
    },
    {
      id: 'kitchen',
      code: 'Zone C',
      title: 'Kitchenette & Tea Point',
      spec: 'Eucalyptus food-safe wipe · Chrome tap descaling · Biodegradable liners',
      frequency: 'Every visit',
    },
    {
      id: 'acoustics',
      code: 'Zone D',
      title: 'Boardroom Carpet & Air',
      spec: 'HEPA filtration vacuuming · Quarterly thermal steam extraction',
      frequency: 'Scheduled + 90d',
    },
  ];

  const [activeId, setActiveId] = useState(zones[0].id);
  const current = zones.find((z) => z.id === activeId) ?? zones[0];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Echo: 05 The Sunlit Threshold — 18-degree morning light shaft crosses the active studio schematic zone. */}
      <div className="lg:col-span-5 space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64] mb-3">
          Annotated Studio Schematic
        </p>
        {zones.map((zone) => {
          const isActive = zone.id === activeId;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveId(zone.id)}
              className={`group relative overflow-hidden w-full text-left rounded-2xl border border-[#D9E6E3] px-4 py-3.5 cursor-pointer transition-colors duration-[260ms] ${
                isActive ? 'bg-[#E1EEEC]' : 'bg-white'
              }`}
            >
              <SunlitShaft active={isActive} />
              <span className="relative z-10 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#132A26]">{zone.title}</span>
                <span className="text-xs font-medium text-[#166F64]">{zone.code}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="group relative overflow-hidden lg:col-span-7 rounded-2xl bg-gradient-to-br from-white to-[#E9F3F1] border border-[#D9E6E3] p-7 min-h-[240px] flex flex-col justify-between">
        <SunlitShaft />
        <div className="relative z-10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
          <span>{current.code} Specification</span>
          <ClipboardCheck className="w-4 h-4 text-[#166F64]" />
        </div>
        <div className="relative z-10 my-6">
          <h3 className="text-xl font-semibold text-[#132A26]">{current.title}</h3>
          <p className="mt-2.5 text-sm leading-[1.65] text-[#4B6762]">{current.spec}</p>
        </div>
        <div className="relative z-10 pt-4 border-t border-[#D9E6E3] flex items-center justify-between text-xs text-[#4B6762]">
          <span>Inspection cadence</span>
          <span className="font-semibold text-[#166F64]">{current.frequency}</span>
        </div>
      </div>
    </section>
  );
}
