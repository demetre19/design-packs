/* Mechanism: Colour-Coded Hamper Quarantine Tag Selector (Wildcard 1) | Interaction: Clicking zone tags switches Truganina laundry hamper seal assignment | Duration: 220ms */
'use client';

import React, { useState } from 'react';

const TAGS = [
  { code: 'BLUE', label: 'Desks & Glass', dot: 'bg-[#2C6B8E]' },
  { code: 'GREEN', label: 'Kitchens', dot: 'bg-[#166F64]' },
  { code: 'AMBER', label: 'Clinical', dot: 'bg-[#B6821D]' },
  { code: 'RED', label: 'Restrooms', dot: 'bg-[#A64237]' },
] as const;

export function Ui12() {
  const [tag, setTag] = useState<string>('GREEN');

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-3">
      {/* Mechanism: Colour-Coded Hamper Quarantine Tag Selector | Interaction: Selecting cloth tag locks hamper colour isolation | Duration: 220ms */}
      {TAGS.map((t) => {
        const active = t.code === tag;
        return (
          <button
            key={t.code}
            type="button"
            onClick={() => setTag(t.code)}
            aria-pressed={active}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
              active
                ? 'border-[#166F64] bg-white text-[#14201E]'
                : 'border-transparent bg-transparent text-[#526460] hover:bg-white/60'
            }`}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${t.dot}`} aria-hidden="true" />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
