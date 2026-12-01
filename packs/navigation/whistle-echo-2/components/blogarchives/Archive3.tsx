/* Artifact: Tabular Reference Ledger | Echo: A 2px #166F64 edge sweeps across each dense index row on hover | Interactions: Category filter tabs narrow tabular rows cleanly. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';

export function Archive3() {
  const cats = ['All', 'Botanical Care', 'Surface Care', 'Glass & Chrome', 'Clinical Hygiene', 'Operations'] as const;
  const [cat, setCat] = useState<(typeof cats)[number]>('All');
  const rows = cat === 'All' ? ARCHIVE_ENTRIES : ARCHIVE_ENTRIES.filter((e) => e.category === cat);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Tabular Reference Ledger | Echo: A 2px #166F64 edge sweeps across each dense index row on hover | Interactions: Category filter tabs narrow tabular rows cleanly. */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#D9E6E3]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Index Volume · Type-Led
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            The Natural Cleaning Reference Ledger
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => {
            const active = c === cat;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className="group relative overflow-hidden rounded-lg bg-[#F6F9F8] border border-[#E1ECE9] px-3 py-1.5 text-xs font-medium text-[#132A26] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.09] border-r-2 border-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? 'translate-x-0' : '-translate-x-full group-hover:translate-x-0'
                  }`}
                />
                <span className="relative z-10">{c}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 divide-y divide-[#EBF2F0]">
        {rows.map((row) => (
          <a
            key={row.id}
            href={`#${row.id}`}
            className="group relative overflow-hidden py-3.5 px-3 flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-sm"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.06] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <span className="relative z-10 w-16 text-xs font-semibold text-[#166F64] tabular-nums shrink-0">
              {row.code}
            </span>
            <span className="relative z-10 flex-1 font-semibold text-[#132A26]">{row.title}</span>
            <span className="relative z-10 w-32 text-xs text-[#4B6762] shrink-0">{row.category}</span>
            <span className="relative z-10 w-24 text-xs text-[#4B6762] tabular-nums shrink-0">
              {row.date}
            </span>
            <span className="relative z-10 w-20 text-xs font-medium text-[#166F64] shrink-0">
              {row.readTime}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
