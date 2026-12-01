/* Mechanism: Fold-Corner Handover Disclosure | Interaction: 03 The Microfibre Fold — opening turns back the curved bottom-right #166F64 fold to expose inspection notes | Duration: 240ms */
'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Ui7() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-white border border-[#D9E6E3] overflow-hidden max-w-md">
      {/* Mechanism: Fold-Corner Handover Disclosure | Interaction: 03 The Microfibre Fold — opening turns back the curved bottom-right #166F64 fold to expose inspection notes | Duration: 240ms */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="group relative overflow-hidden w-full pl-5 pr-11 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
      >
        <span className="text-sm font-semibold text-[#132A26]">
          Inspect 90-Day Wellbeing Check-In Scope
        </span>
        <ChevronRight
          className={`w-4 h-4 text-[#166F64] transition-transform duration-[240ms] ${
            open ? 'rotate-90' : 'rotate-0'
          }`}
        />
        <MicrofibreFold active={open} />
      </button>

      {open && (
        <div className="px-5 pb-4 pt-2 border-t border-[#EBF2F0] text-xs leading-relaxed text-[#4B6762]">
          Every 60–90 days, Katrina or Ivan reviews your high-touch zones, consumable levels,
          and any extra glazing or steam requests.
        </div>
      )}
    </div>
  );
}
