/* Artifact: The Tree-Nation Planting Certificate | Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms across the certificate and cadence selector | Interactions: Selecting visit frequency updates projected planted trees. */
'use client';

import { useState } from 'react';
import { TreePine } from 'lucide-react';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Content6() {
  const [visitsPerWeek, setVisitsPerWeek] = useState(3);
  const annualTrees = visitsPerWeek * 52;

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Tree-Nation Planting Certificate | Echo: 02 The Eucalyptus Plume — translucent botanical meniscus blooms across the certificate and cadence selector | Interactions: Selecting visit frequency updates projected planted trees. */}
      <div className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-7 md:p-9">
        <EucalyptusPlume />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
              <TreePine className="w-4 h-4" />
              <span>Certificate No. TN-WCA-18200</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
              1 Cleaning Visit = 1 Tree Planted
            </h2>
          </div>

          <div className="rounded-xl bg-white border border-[#D9E6E3] px-5 py-3 text-right">
            <p className="text-2xl font-semibold text-[#166F64] tabular-nums">18,200+</p>
            <p className="text-[11px] text-[#4B6762]">Cumulative trees planted</p>
          </div>
        </div>

        <div className="relative z-10 mt-8 pt-6 border-t border-[#D9E6E3] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
              Estimate your building’s annual contribution
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3, 5].map((n) => {
                const active = n === visitsPerWeek;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setVisitsPerWeek(n)}
                    className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] px-4 py-2 text-xs font-semibold text-[#132A26] cursor-pointer tabular-nums"
                  >
                    <EucalyptusPlume active={active} />
                    <span className="relative z-10">{n}x / week</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pl-5 border-l-2 border-[#166F64]">
            <p className="text-3xl font-semibold text-[#132A26] tabular-nums">
              {annualTrees} trees / year
            </p>
            <p className="text-xs text-[#4B6762]">Planted across 11 verified Tree-Nation sites</p>
          </div>
        </div>
      </div>
    </section>
  );
}
