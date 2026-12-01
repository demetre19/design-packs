/* Record type: Inverted Thermal Steam Certificate | Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms softly across #166F64 card | Hover: Blooms plume outward and slides turnaround timing laterally. */
'use client';

import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Card13() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#166F64] text-white p-6 max-w-sm">
      {/* Record type: Inverted Thermal Steam Certificate | Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms softly across #166F64 card | Hover: Blooms plume outward and slides turnaround timing laterally. */}
      <EucalyptusPlume tone="dark" />
      <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8E4DF]">
        Carpet Steam Restoration
      </span>
      <h3 className="relative z-10 mt-2 text-lg font-semibold">95°C Thermal Extraction</h3>
      <div className="relative z-10 mt-3 overflow-hidden">
        <p className="text-xs text-[#A7D8D1] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
          Dry within 2–3 hours · Allergen lift certified
        </p>
      </div>
    </article>
  );
}
