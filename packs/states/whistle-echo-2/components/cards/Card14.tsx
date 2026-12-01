/* Record type: Horizontal Wellbeing Ambassador Dispatch | Echo: 06 The Breath Mark — twin open #166F64 arcs frame the ambassador phone trigger | Hover: Rotates open arcs and slides Melbourne phone line across. */
'use client';

import { Phone } from 'lucide-react';
import { WHISTLE_BRAND } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Card14() {
  return (
    <article className="group rounded-2xl bg-white border border-[#D9E6E3] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      {/* Record type: Horizontal Wellbeing Ambassador Dispatch | Echo: 06 The Breath Mark — twin open #166F64 arcs frame the ambassador phone trigger | Hover: Rotates open arcs and slides Melbourne phone line across. */}
      <div className="flex items-center gap-3.5">
        <BreathMark>
          <Phone className="w-3.5 h-3.5 text-[#166F64]" />
        </BreathMark>
        <div>
          <p className="text-sm font-semibold text-[#132A26]">
            {WHISTLE_BRAND.operationsLead} &amp; {WHISTLE_BRAND.founder}
          </p>
          <p className="text-xs text-[#4B6762]">Melbourne Client Wellbeing Ambassadors</p>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] tabular-nums">
          <span>{WHISTLE_BRAND.phones[0]}</span>
        </div>
      </div>
    </article>
  );
}
