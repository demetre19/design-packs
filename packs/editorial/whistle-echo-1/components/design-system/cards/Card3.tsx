/* Record type: Inverted Night-Shift Bio-Quarantine Card | Echo: Microfibre Fold corner glow inversion | Hover: Corner fold opens into bright teal while protocol badge lifts */
import React from 'react';
import { ArrowUpRight, ShieldAlert } from 'lucide-react';

export function Card3() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-xs overflow-hidden rounded-2xl border border-[#243633] bg-[#14201E] p-6 pb-10 text-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Inverted Night-Shift Bio-Quarantine Card | Echo: Microfibre Fold | Hover: Curved bottom-right corner fold brightens to #166F64 */}
      <div className="flex items-center justify-between text-[11px] text-[#9EB5AF]">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <ShieldAlert className="h-3.5 w-3.5 text-[#5BB8AA]" aria-hidden="true" />
          CLINICAL ISOLATION
        </span>
        <span className="tabular-nums">75°C</span>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-white">
        Red &amp; Amber Cloth Quarantine
      </h3>

      <p className="mt-3 text-xs leading-relaxed text-[#B9CAC5]">
        Restroom and medical suite microfibre cloths are sealed immediately on site and
        laundered separately at Truganina HQ.
      </p>

      <div className="mt-5 border-t border-white/15 pt-3 text-[11px] tabular-nums text-[#88A59E]">
        Zero shared hampers · ISO-compliant
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 flex h-9 w-9 origin-bottom-right items-center justify-center rounded-tl-[16px] bg-white/10 text-[#88D4C8] transition-all duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] group-hover:bg-[#166F64] group-hover:text-white"
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-[220ms] group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
      </span>
    </article>
  );
}
