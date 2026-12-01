/* Artifact: Numbered Catalogue Index | Echo: 03 · The Microfibre Fold (tucked corner fold lifts diagonally on hover) | Interactions: Search input filters guide entries by ingredient or topic. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Archive4() {
  const [query, setQuery] = useState('');
  const filtered = ARCHIVE_ENTRIES.filter((e) =>
    `${e.title} ${e.category} ${e.format}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Numbered Catalogue Index | Echo: 03 · The Microfibre Fold | Interactions: Search input filters guide entries by ingredient or topic. */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9E6E3]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Catalogue Volume · Pure Typography
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            WC-01 through WC-08 Compendium
          </h2>
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="archive4-search" className="sr-only">
            Filter catalogue
          </label>
          <input
            id="archive4-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by eucalyptus, glass, ISO..."
            className="w-full rounded-xl bg-white border border-[#D9E6E3] px-4 py-2 text-xs text-[#132A26] focus:outline-none focus:border-[#166F64]"
          />
        </div>
      </div>

      <ol className="mt-6 space-y-2.5">
        {filtered.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] pl-5 pr-11 py-4 flex flex-wrap items-baseline justify-between gap-4"
            >
              <MicrofibreFold />
              <div className="relative z-10 flex items-baseline gap-4">
                <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                  {item.code}
                </span>
                <span className="text-sm font-semibold text-[#132A26]">{item.title}</span>
              </div>
              <span className="relative z-10 text-xs text-[#4B6762] tabular-nums">
                {item.format} · {item.date} · {item.readTime}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
