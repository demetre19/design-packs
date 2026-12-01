/* Artifact: Melbourne Suburb Precinct Visual Archive | Echo: Canopy Arch crowning the precinct journal strip | Interactions: Selecting any Melbourne suburb highlights local architectural studies and reports */
'use client';

import React, { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { CanopyArchCrown } from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

const PRECINCTS = ['All Suburbs', 'Fitzroy', 'South Melbourne', 'Melbourne CBD', 'Richmond', 'Southbank'] as const;

export function Archive9() {
  const [precinct, setPrecinct] = useState<string>('All Suburbs');
  const entries =
    precinct === 'All Suburbs'
      ? ARCHIVE_ENTRIES.slice(0, 6)
      : ARCHIVE_ENTRIES.filter((a) =>
          a.suburb.toLowerCase().includes(precinct.toLowerCase())
        );

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Melbourne Suburb Precinct Visual Archive | Echo: Canopy Arch crowning horizontal strip plates | Interactions: Suburb buttons focus field reports by precinct */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 09 · SUBURB PRECINCT PLATES
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Field Journals by Melbourne Suburb
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRECINCTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrecinct(p)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                precinct === p
                  ? 'bg-[#166F64] text-white'
                  : 'border border-[#DCE5E2] bg-[#F7F9F8] text-[#526460] hover:text-[#14201E]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-4 transition-colors hover:border-[#166F64]/45 md:flex-row md:items-center"
          >
            <CanopyArchCrown />
            <EditorialPlate seed={entry.plateSeed} className="h-36 w-full shrink-0 md:w-60" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#166F64]">
                {entry.suburb} · {entry.series} · {entry.readTime}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-[#14201E] group-hover:text-[#166F64] transition-colors">
                {entry.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526460]">
                {entry.summary}
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#526460]">
                {entry.author} · Published {entry.date}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
