/* Artifact: Chronological Morning Dispatches Register (2024–2026) | Echo: Eucalyptus Droplet marking era groups + subtle text search | Interactions: Search filters dispatches across reverse chronological year spine */
'use client';

import React, { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const YEARS = ['2026', '2025', '2024'] as const;

export function Archive1() {
  const [query, setQuery] = useState('');
  const filtered = ARCHIVE_ENTRIES.filter((entry) =>
    `${entry.title} ${entry.series} ${entry.suburb}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Chronological Dispatches Register | Echo: Eucalyptus Droplet along year markers | Interactions: Live search filters chronological register */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECEA] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 01 · CHRONOLOGICAL REGISTER
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Morning Dispatches, Reverse-Chronological
          </h2>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="arch1-search" className="sr-only">Filter archive entries</label>
          <input
            id="arch1-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by topic or suburb..."
            className="w-full rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] px-3.5 py-2 text-xs text-[#14201E] focus:border-[#166F64] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 space-y-10">
        {YEARS.map((year) => {
          const entries = filtered.filter((e) => e.year === year);
          if (entries.length === 0) return null;
          return (
            <div key={year} className="flex flex-col gap-4 md:flex-row">
              <div className="w-28 shrink-0">
                <span className="inline-flex items-center gap-2 text-lg font-semibold tabular-nums text-[#166F64]">
                  <EucalyptusDroplet active />
                  {year}
                </span>
              </div>

              <div className="flex-1 divide-y divide-[#E6ECEA] border-t border-[#E6ECEA] md:border-t-0">
                {entries.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group flex flex-col justify-between gap-2 py-4 first:pt-0 sm:flex-row sm:items-baseline"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#526460]">
                        {item.series} · {item.format} · {item.suburb}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-[#14201E] transition-colors group-hover:text-[#166F64]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-4 text-xs tabular-nums text-[#526460]">
                      <span>{item.date}</span>
                      <span className="font-medium text-[#166F64]">{item.readTime}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
