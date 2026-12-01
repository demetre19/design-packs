/* Artifact: Client Correspondence & Field-Memo Bundle | Echo: Whistle Curve framing correspondence headers + Microfibre Sweep on attached memos | Interactions: Selecting correspondence entries highlights author dispatch details */
'use client';

import React, { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { SweepSheenOverlay, SweepTab, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Archive7() {
  const [selectedId, setSelectedId] = useState(ARCHIVE_ENTRIES[4].id);
  const current = ARCHIVE_ENTRIES.find((a) => a.id === selectedId) ?? ARCHIVE_ENTRIES[4];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Client Correspondence & Memo Bundle | Echo: Whistle Curve + Microfibre Sweep | Interactions: Clicking any memo row opens its correspondence summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECEA] pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
            <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ARCHIVE 07 · CORRESPONDENCE BUNDLE
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Letters &amp; 90-Day Memos from Melbourne Sites
          </h2>
        </div>
        <WhistleCurveMark />
      </div>

      {/* Featured memo block */}
      <div className="mt-6 rounded-2xl border border-[#166F64]/30 bg-[#F4F8F6] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#166F64]">
          <span className="font-semibold">{current.author} · {current.suburb}</span>
          <span className="tabular-nums">{current.date} · {current.readTime}</span>
        </div>
        <h3 className="mt-2 text-xl font-semibold text-[#14201E]">{current.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#526460]">{current.summary}</p>
      </div>

      {/* Attached bundle list */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {ARCHIVE_ENTRIES.slice(0, 8).map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#166F64] bg-[#F4F8F6]'
                  : 'border-[#E6ECEA] bg-white hover:border-[#166F64]/45'
              }`}
            >
              <SweepSheenOverlay />
              <SweepTab />
              <div className="relative z-10 min-w-0">
                <p className="truncate text-xs font-semibold text-[#14201E]">{item.title}</p>
                <p className="text-[11px] text-[#526460]">
                  {item.format} · {item.date}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
