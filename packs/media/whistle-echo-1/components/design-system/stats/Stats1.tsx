/* Echo: Canopy Arch crowning all four Tree Nation & operational metric cards */
import React from 'react';
import { STATS } from '@/lib/whistle-brand';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Stats1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch curving across the top of each metric block */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            tabIndex={0}
            className="group relative overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 transition-colors hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <CanopyArchCrown />
            <p className="mt-1 text-3xl font-semibold tabular-nums tracking-[-0.03em] text-[#14201E] transition-colors duration-[230ms] group-hover:text-[#166F64]">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-medium text-[#14201E]">{stat.label}</p>
            <p className="mt-1 text-xs text-[#526460]">{stat.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
