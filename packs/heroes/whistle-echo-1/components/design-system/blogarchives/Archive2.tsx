/* Artifact: Type-Led Specification & Publication Index | Echo: Microfibre Sweep gliding across dense catalogue rows | Interactions: Sort toggle switches between Publication Order and Format Type */
'use client';

import React, { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

export function Archive2() {
  const [sortBy, setSortBy] = useState<'date' | 'series'>('date');
  const sorted = [...ARCHIVE_ENTRIES].sort((a, b) =>
    sortBy === 'series' ? a.series.localeCompare(b.series) : b.ref.localeCompare(a.ref)
  );

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Type-Led Specification Catalogue | Echo: Microfibre Sweep | Interactions: Sort controls reorder catalogue index rows */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 02 · SPECIFICATION INDEX VOLUME
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Numbered Whistle Clean Records ({ARCHIVE_ENTRIES.length})
          </h2>
        </div>

        <div className="inline-flex gap-1 rounded-xl border border-[#DCE5E2] bg-white p-1 text-xs">
          <button
            type="button"
            onClick={() => setSortBy('date')}
            className={`rounded-lg px-3 py-1.5 font-medium cursor-pointer ${
              sortBy === 'date' ? 'bg-[#166F64] text-white' : 'text-[#526460]'
            }`}
          >
            Sort: Latest Ref
          </button>
          <button
            type="button"
            onClick={() => setSortBy('series')}
            className={`rounded-lg px-3 py-1.5 font-medium cursor-pointer ${
              sortBy === 'series' ? 'bg-[#166F64] text-white' : 'text-[#526460]'
            }`}
          >
            Sort: Series
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {sorted.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group relative flex flex-col justify-between gap-2 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-4 py-3 md:flex-row md:items-center"
          >
            <SweepSheenOverlay />
            <div className="relative z-10 flex min-w-0 items-center gap-3">
              <SweepTab />
              <span className="shrink-0 text-[11px] font-semibold tabular-nums text-[#166F64]">
                {item.ref}
              </span>
              <span className="truncate text-sm font-semibold text-[#14201E]">
                {item.title}
              </span>
            </div>
            <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-4 pl-5 text-xs text-[#526460] md:pl-0">
              <span>{item.series}</span>
              <span className="tabular-nums">{item.date}</span>
              <span className="font-medium text-[#166F64]">{item.readTime}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
