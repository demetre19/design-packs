/* Artifact: The End-of-Lease Bond Inventory | Echo: Room selector tabs sweep a 2px #166F64 blade across to display the property manager exit checklist | Interactions: Selecting rooms switches exact bond inspection items. */
'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

export function Content8() {
  const rooms = [
    {
      name: 'Kitchen & Joinery',
      items: ['Rangehood baffles degreased', 'Oven glass & racks carbon-cleared', 'Inside drawers & cupboard tracks wiped'],
    },
    {
      name: 'Glazing & Sills',
      items: ['Interior glass panes polished', 'Aluminium window tracks vacuumed', 'Skirting boards & architraves dusted'],
    },
    {
      name: 'Wet Areas & Flooring',
      items: ['Shower screen mineral scale lifted', 'Exhaust fan grilles wiped clear', 'Carpet thermal steam extraction certificate'],
    },
  ];
  const [roomIdx, setRoomIdx] = useState(0);
  const current = rooms[roomIdx];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 flex flex-col lg:flex-row gap-8">
      {/* Artifact: The End-of-Lease Bond Inventory | Echo: Room selector tabs sweep a 2px #166F64 blade across to display the property manager exit checklist | Interactions: Selecting rooms switches exact bond inspection items. */}
      <div className="lg:w-[38%] space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64] mb-3">
          Bond Inspection Standard
        </p>
        {rooms.map((r, i) => {
          const active = i === roomIdx;
          return (
            <button
              key={r.name}
              type="button"
              onClick={() => setRoomIdx(i)}
              className="group relative overflow-hidden w-full rounded-xl bg-white border border-[#D9E6E3] px-4 py-3.5 text-left text-sm font-semibold text-[#132A26] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.08] border-r-2 border-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? 'translate-x-0'
                    : '-translate-x-[calc(100%-2px)] group-hover:translate-x-0'
                }`}
              />
              <span className="relative z-10">{r.name}</span>
            </button>
          );
        })}
      </div>

      <div className="lg:w-[62%] rounded-xl bg-white border border-[#D9E6E3] p-7">
        <h3 className="text-lg font-semibold text-[#132A26]">{current.name} — Sign-Off</h3>
        <ul className="mt-5 space-y-3">
          {current.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-sm text-[#4B6762] pb-3 border-b border-[#EBF2F0] last:border-b-0 last:pb-0"
            >
              <Check className="w-4 h-4 text-[#166F64] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
