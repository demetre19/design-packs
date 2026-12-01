/* Mechanism: Four-Zone Microfibre Tab Selector | Interaction: Eucalyptus Droplet settles into active zone tab while updating isolation summary | Duration: 240ms */
'use client';

import React, { useState } from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const ZONES = [
  { id: 'blue', label: 'Cobalt · Desks', summary: 'Workstations, glass doors, acoustic timber.' },
  { id: 'green', label: 'Green · Kitchen', summary: 'Food prep benches, espresso stations, compost caddies.' },
  { id: 'amber', label: 'Amber · Clinic', summary: 'Treatment beds, ISO cabinetry, childcare play mats.' },
  { id: 'red', label: 'Red · Restroom', summary: 'Quarantined sanitary fixtures & separate hamper.' },
] as const;

export function Ui8() {
  const [zone, setZone] = useState<'blue' | 'green' | 'amber' | 'red'>('green');
  const current = ZONES.find((z) => z.id === zone) ?? ZONES[1];

  return (
    <div className="max-w-xl rounded-2xl border border-[#DCE5E2] bg-white p-4">
      {/* Mechanism: Four-Zone Microfibre Tab Selector | Interaction: Eucalyptus Droplet tracks selected cloth zone | Duration: 240ms */}
      <div
        role="tablist"
        aria-label="Microfibre cloth zone tabs"
        className="flex flex-wrap gap-1 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] p-1"
      >
        {ZONES.map((z) => {
          const active = z.id === zone;
          return (
            <button
              key={z.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setZone(z.id)}
              className={`group flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-[240ms] cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-white text-[#14201E] shadow-[0_1px_2px_rgba(20,32,30,0.06)]'
                  : 'text-[#526460] hover:text-[#14201E]'
              }`}
            >
              <EucalyptusDroplet active={active} />
              <span>{z.label}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 px-1 text-xs text-[#526460]">{current.summary}</p>
    </div>
  );
}
