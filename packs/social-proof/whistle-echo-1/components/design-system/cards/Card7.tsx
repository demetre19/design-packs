/* Record type: Inverted Eucalyptus Brand Seal Card | Echo: Canopy Arch cream crown on teal card | Hover: Crown expands cleanly across top edge as reforestation tally illuminates */
import React from 'react';
import { Trees } from 'lucide-react';

export function Card7() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-sm overflow-hidden rounded-3xl bg-[#166F64] p-7 text-white focus-visible:outline-2 focus-visible:outline-[#14201E]"
    >
      {/* Record type: Inverted Eucalyptus Brand Seal Card | Echo: Canopy Arch | Hover: Soft cream canopy crest widens across the top crown */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-2.5 w-28 -translate-x-1/2 origin-top rounded-b-full bg-white/25 scale-x-90 transition-all duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-125 group-hover:bg-white/40"
      />

      <div className="flex items-center justify-between text-xs text-white/80">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Trees className="h-4 w-4" aria-hidden="true" />
          Tree Nation Partner
        </span>
        <span className="tabular-nums">1 VISIT = 1 TREE</span>
      </div>

      <p className="mt-6 text-4xl font-semibold tabular-nums tracking-[-0.03em]">
        18,200+
      </p>
      <p className="mt-1 text-sm font-medium text-white/90">
        Trees planted across 11 countries
      </p>

      <p className="mt-4 border-t border-white/20 pt-4 text-xs leading-relaxed text-white/80">
        12.95 hectares reforested directly through routine Melbourne commercial and clinic cleans.
      </p>
    </article>
  );
}
