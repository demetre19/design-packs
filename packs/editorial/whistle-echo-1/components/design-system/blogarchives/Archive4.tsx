/* Artifact: Architectural Morning Plates Journal Archive | Echo: Canopy Arch crowning hovered plate cards | Interactions: Series filter pills switch architectural plate collections cleanly */
'use client';

import React, { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { CanopyArchCrown } from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

const SERIES_FILTERS = ['All', 'Morning Craft', 'Medical & ISO', 'Eco Formulary', 'Client Care', 'Tree Nation'] as const;

export function Archive4() {
  const [series, setSeries] = useState<string>('All');
  const visible =
    series === 'All'
      ? ARCHIVE_ENTRIES.slice(0, 6)
      : ARCHIVE_ENTRIES.filter((a) => a.series === series);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Architectural Plate Journal Archive | Echo: Canopy Arch crowning each visual plate | Interactions: Series filter toggles visible plates */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E2] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 04 · ARCHITECTURAL PLATE INDEX
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Daylight Studies &amp; Surface Plates
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SERIES_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSeries(s)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                series === s
                  ? 'bg-[#166F64] text-white'
                  : 'border border-[#DCE5E2] bg-white text-[#526460] hover:text-[#14201E]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-4 transition-colors hover:border-[#166F64]/45"
          >
            <CanopyArchCrown />
            <EditorialPlate seed={entry.plateSeed} label={entry.suburb} className="h-44 w-full" />
            <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-[#166F64]">
              <span>{entry.series} · {entry.format}</span>
              <span className="tabular-nums text-[#526460]">{entry.date} · {entry.readTime}</span>
            </div>
            <h3 className="mt-1.5 text-base font-semibold text-[#14201E] group-hover:text-[#166F64] transition-colors">
              {entry.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#526460]">{entry.summary}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
