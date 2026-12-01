/* Mechanism: Botanical Spec Plume Trigger | Interaction: 02 The Eucalyptus Plume — hovering blooms the botanical corner plume while sliding dilution notes horizontally | Duration: 380ms */
'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Ui10() {
  const [open, setOpen] = useState(false);

  return (
    <div className="inline-flex items-center gap-3">
      {/* Mechanism: Botanical Spec Plume Trigger | Interaction: 02 The Eucalyptus Plume — hovering blooms the botanical corner plume while sliding dilution notes horizontally | Duration: 380ms */}
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        className="group relative overflow-hidden inline-flex items-center gap-2 rounded-2xl bg-white border border-[#D9E6E3] px-4 py-2 text-xs font-semibold text-[#132A26] cursor-pointer"
      >
        <EucalyptusPlume active={open} />
        <Info className="relative z-10 w-3.5 h-3.5 text-[#166F64]" />
        <span className="relative z-10">90% Eucalyptus Spec</span>
      </button>

      <div className="overflow-hidden">
        <div
          role="tooltip"
          aria-hidden={!open}
          className={`rounded-xl bg-[#132A26] text-white px-3.5 py-2 text-xs transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'translate-x-0' : '-translate-x-full pointer-events-none'
          }`}
        >
          Biodegradable, ammonia-free, safe for childcare benches.
        </div>
      </div>
    </div>
  );
}
