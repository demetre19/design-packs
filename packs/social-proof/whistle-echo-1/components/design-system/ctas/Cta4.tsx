/* Echo: Canopy Arch crowning the Tree Nation sustainability pledge callout */
import React from 'react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Cta4() {
  return (
    <section
      tabIndex={0}
      className="group relative overflow-hidden rounded-3xl border border-[#DCE5E2] bg-white px-6 py-12 text-center md:px-12 focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Echo: Canopy Arch gently arching over the reforestation pledge CTA */}
      <CanopyArchCrown />
      <div className="mx-auto max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#166F64]">
          <Sprout className="h-4 w-4" aria-hidden="true" />
          <span>1 Cleaning Visit = 1 Tree Planted</span>
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          Switch to eco-conscious commercial cleaning that gives back every visit.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#526460]">
          Join Melbourne studios and schools helping reforest 12.95+ hectares through Tree Nation.
        </p>
        <div className="mt-7 flex justify-center">
          <a
            href="#tree-nation"
            className="inline-flex items-center gap-2 rounded-xl bg-[#166F64] px-6 py-3 text-sm font-medium text-white hover:bg-[#125B52] transition-colors whitespace-nowrap"
          >
            <span>Start With a Site Walk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
