/* Echo: Microfibre Fold on dual conversion cards (Office & Medical) */
import React from 'react';
import { ArrowUpRight, Building2, ShieldCheck } from 'lucide-react';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Cta2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold tucked into both conversion pathway cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <a
          href="#office-quote"
          className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 pr-14 transition-colors duration-[220ms] hover:border-[#166F64]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#166F64]/[0.09] text-[#166F64]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#14201E]">
                Request an Office Clean Quote
              </h3>
              <p className="mt-1 text-sm text-[#526460]">
                Dedicated cleaners and 90% eucalyptus oils for CBD & inner suburbs.
              </p>
            </div>
          </div>
          <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
        </a>

        <a
          href="#medical-quote"
          className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 pr-14 transition-colors duration-[220ms] hover:border-[#166F64]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#166F64]/[0.09] text-[#166F64]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#14201E]">
                Book ISO Medical & Childcare Scope
              </h3>
              <p className="mt-1 text-sm text-[#526460]">
                Colour-coded microfibre separation and child-safe sanitisation.
              </p>
            </div>
          </div>
          <MicrofibreFoldCorner icon={<ArrowUpRight className="h-3.5 w-3.5" />} />
        </a>
      </div>
    </section>
  );
}
