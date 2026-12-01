/* Echo: Microfibre Sweep across Tree Nation reforestation stat ledger rows */
import React from 'react';
import { Sprout } from 'lucide-react';
import { STATS } from '@/lib/whistle-brand';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

export function Stats2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Microfibre Sweep passing left-to-right across eco footprint metric rows */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#166F64]">
            <Sprout className="h-4 w-4" aria-hidden="true" />
            <span>Tree Nation Footprint</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Measurable environmental return on every clean.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#526460]">
            Every scheduled clean automatically logs one planted tree through Tree Nation,
            pairing spotless offices with verified global reforestation.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              tabIndex={0}
              className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <div className="relative z-10 flex items-center gap-3.5">
                <SweepTab />
                <div>
                  <p className="text-sm font-medium text-[#14201E]">{stat.label}</p>
                  <p className="text-xs text-[#526460]">{stat.note}</p>
                </div>
              </div>
              <p className="relative z-10 text-xl font-semibold tabular-nums text-[#166F64]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
