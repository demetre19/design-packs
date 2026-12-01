/* Mechanism: Fold-Corner Quality Note Disclosure Accordion | Interaction: Microfibre fold deepens to solid teal while check-in summary opens without bounce | Duration: 220ms */
'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Ui6() {
  const [open, setOpen] = useState(true);

  return (
    <div className="group relative max-w-lg overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white pb-4 focus-within:border-[#166F64]">
      {/* Mechanism: Fold-Corner Quality Note Disclosure Accordion | Interaction: Disclosure opens smoothly at 220ms while fold corner illuminates | Duration: 220ms */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 pt-5 pb-2 pr-12 text-left cursor-pointer focus-visible:outline-none"
      >
        <div>
          <p className="text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
            90-DAY WELLBEING CHECK-IN SLIP
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#14201E]">
            What does Ambassador Ivan inspect during each quarterly visit?
          </p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#166F64] transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        className={`grid transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pt-2 pr-12 text-xs leading-relaxed text-[#526460]">
            Every 60–90 days Ivan walks high-touch handles, pantry joinery, cloth separation
            hampers, and glass edges alongside your office lead—fixing seasonal wear before
            anything becomes an issue.
          </p>
        </div>
      </div>

      <MicrofibreFoldCorner />
    </div>
  );
}
