/* Echo: Footprint buttons and quote trigger express the 2px #166F64 squeegee pass laterally across each row. */
'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function Pricing2() {
  const scopes = [
    {
      id: 'compact',
      label: 'Under 250 m²',
      hours: '1.5 – 2 hrs / visit',
      trees: '4–12 trees / month',
      allocation: '1 dedicated cleaner',
    },
    {
      id: 'mid',
      label: '250 – 600 m²',
      hours: '2.5 – 4 hrs / visit',
      trees: '12–20 trees / month',
      allocation: '2-person specialist team',
    },
    {
      id: 'large',
      label: '600+ m² Floorplate',
      hours: '4 – 7 hrs / visit',
      trees: '20+ trees / month',
      allocation: 'Team + Wellbeing Ambassador',
    },
  ];

  const [selected, setSelected] = useState(scopes[0].id);
  const current = scopes.find((s) => s.id === selected) ?? scopes[0];

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: Footprint buttons and quote trigger express the 2px #166F64 squeegee pass laterally across each row. */}
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Site Footprint Planner
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Select your workspace area for a 24-hour quote scope
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {scopes.map((scope) => {
          const active = scope.id === selected;
          return (
            <button
              key={scope.id}
              type="button"
              onClick={() => setSelected(scope.id)}
              className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] px-5 py-4 text-left cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.08] border-r-2 border-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? 'translate-x-0'
                    : '-translate-x-[calc(100%-2px)] group-hover:translate-x-0'
                }`}
              />
              <span className="relative z-10 block text-sm font-semibold text-[#132A26]">
                {scope.label}
              </span>
              <span className="relative z-10 block text-xs text-[#4B6762] mt-0.5 tabular-nums">
                {scope.hours}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-white border border-[#D9E6E3] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 text-sm">
          <div>
            <p className="text-xs text-[#4B6762]">Estimated Visit Window</p>
            <p className="mt-1 font-semibold text-[#132A26] tabular-nums">{current.hours}</p>
          </div>
          <div>
            <p className="text-xs text-[#4B6762]">Dedicated Staffing</p>
            <p className="mt-1 font-semibold text-[#132A26]">{current.allocation}</p>
          </div>
          <div>
            <p className="text-xs text-[#4B6762]">Tree-Nation Impact</p>
            <p className="mt-1 font-semibold text-[#166F64] tabular-nums">{current.trees}</p>
          </div>
        </div>

        <button
          type="button"
          className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-xl bg-[#166F64] px-5 py-3 text-sm font-medium text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#0F524A] border-r-2 border-[#A7D8D1] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          <span className="relative z-10">Book On-Site Walkthrough</span>
          <ArrowRight className="relative z-10 w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
