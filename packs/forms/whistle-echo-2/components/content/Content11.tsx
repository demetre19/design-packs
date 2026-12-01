/* Artifact: The Childcare Toxicity-Free Clearance | Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly inside overlapping safety sheets | Interactions: Hovering either sheet expands the botanical corner meniscus. */
'use client';

import { Check, X } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Content11() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Childcare Toxicity-Free Clearance | Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly inside overlapping safety sheets | Interactions: Hovering either sheet expands the botanical corner meniscus. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Childcare Toxicity-Free Clearance
      </h2>

      <div className="mt-6 flex flex-col lg:flex-row items-stretch">
        <div className="group relative overflow-hidden lg:flex-1 rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-7 z-10">
          <EucalyptusPlume />
          <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64]">
            Approved in Early Learning
          </p>
          <ul className="relative z-10 mt-4 space-y-2.5 text-sm text-[#132A26]">
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#166F64]" />
              <span>Pure Australian eucalyptus oil disinfectant</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#166F64]" />
              <span>Plant-based castile soap for cots &amp; meal tables</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="w-4 h-4 text-[#166F64]" />
              <span>Biodegradable bin liners &amp; fragrance-free rinse</span>
            </li>
          </ul>
        </div>

        <div className="group relative overflow-hidden lg:flex-1 rounded-2xl bg-white border border-[#D9E6E3] p-7 lg:-ml-4 lg:mt-6 z-20 shadow-sm">
          <EucalyptusPlume />
          <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
            Excluded from Every Kit
          </p>
          <ul className="relative z-10 mt-4 space-y-2.5 text-sm text-[#4B6762]">
            <li className="flex items-center gap-2.5">
              <X className="w-4 h-4 text-[#8AA39D]" />
              <span>Chlorine bleach or quaternary ammonia vapours</span>
            </li>
            <li className="flex items-center gap-2.5">
              <X className="w-4 h-4 text-[#8AA39D]" />
              <span>Synthetic aerosol masking perfumes</span>
            </li>
            <li className="flex items-center gap-2.5">
              <X className="w-4 h-4 text-[#8AA39D]" />
              <span>Petroleum solvent floor strippers</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
