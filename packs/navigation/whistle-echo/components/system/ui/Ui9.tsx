'use client';
/* Mechanism: Botanical Sector Tabs | Interaction: curved flank brackets frame the active cleaning discipline | Duration: 200ms */
import {useState} from 'react';

const TABS = ['Commercial', 'Medical', 'Childcare', 'End-of-Lease'];

export function Ui9() {
  const [active, setActive] = useState('Commercial');

  return (
    <div role="tablist" aria-label="Cleaning discipline" className="inline-flex flex-wrap items-center gap-2 rounded-xl bg-[#F8FBFA] p-1.5">
      {/* Mechanism: Botanical Sector Tabs | Interaction: curved brackets open on active tab | Duration: 200ms */}
      {TABS.map((tab) => {
        const isSelected = active === tab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => setActive(tab)}
            className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-[#122623] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="h-4 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
              style={{
                opacity: isSelected ? 1 : 0,
                transform: isSelected ? 'translateX(-3px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <span className="px-1.5 whitespace-nowrap">{tab}</span>
            <span
              aria-hidden="true"
              className="h-4 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
              style={{
                opacity: isSelected ? 1 : 0,
                transform: isSelected ? 'translateX(3px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
