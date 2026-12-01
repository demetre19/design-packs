/* Record type: Tall Bond-Exit Inspection Card | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 corner fold lifts cleanly to pair with checklist cue | Hover: Lifts tucked fold diagonally and slides sign-off line across. */
'use client';

import { CheckCircle2 } from 'lucide-react';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Card10() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] p-6 pb-8 min-h-[280px] max-w-[260px] flex flex-col justify-between">
      {/* Record type: Tall Bond-Exit Inspection Card | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 corner fold lifts cleanly to pair with checklist cue | Hover: Lifts tucked fold diagonally and slides sign-off line across. */}
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
          Exit Standard
        </span>
        <h3 className="mt-2 text-lg font-semibold text-[#132A26]">
          End-of-Lease Bond Clean
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-[#4B6762]">
          Ovens, cabinetry, internal glass, and skirting boards inspected for property manager
          handover.
        </p>
      </div>

      <div className="pt-4 pr-6 border-t border-[#EBF2F0] overflow-hidden">
        <div className="-translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center gap-2 text-xs font-semibold text-[#166F64]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Bond-back checklist included</span>
        </div>
      </div>
      <MicrofibreFold />
    </article>
  );
}
