/* Record type: Pure Data Inspection Slip | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks cleanly into the numeric slip | Hover: Lifts the corner fold diagonally by 4px. */
'use client';

import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Card2() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-5 pb-8 max-w-xs">
      {/* Record type: Pure Data Inspection Slip | Echo: 03 The Microfibre Fold — bottom-right curved #166F64 fold tucks cleanly into the numeric slip | Hover: Lifts the corner fold diagonally by 4px. */}
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
          Audit Ref 90-D
        </span>
        <span className="text-xs font-semibold text-[#166F64] tabular-nums">100%</span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-[#132A26] tabular-nums">90 Days</p>
      <p className="mt-1 text-xs text-[#4B6762] pr-5">
        Scheduled Wellbeing Ambassador check-in cadence
      </p>
      <MicrofibreFold />
    </article>
  );
}
