/* Artifact: Two-Pane 90-Day Audit & Reading Binder | Echo: Microfibre Sweep along spine index + Microfibre Fold on preview folio | Interactions: Clicking any spine title loads its full plate and metadata preview alongside */
'use client';

import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import {
  MicrofibreFoldCorner,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

export function Archive10() {
  const [selectedId, setSelectedId] = useState(ARCHIVE_ENTRIES[1].id);
  const current = ARCHIVE_ENTRIES.find((a) => a.id === selectedId) ?? ARCHIVE_ENTRIES[1];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Two-Pane Audit & Reading Binder | Echo: Microfibre Sweep + Microfibre Fold | Interactions: Spine row selection loads live folio preview */}
      <div className="flex items-center justify-between gap-4 border-b border-[#DCE5E2] pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ARCHIVE 10 · INTERACTIVE READING BINDER
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Inspect Any Record Without Leaving the Index
          </h2>
        </div>
        <span className="text-xs font-semibold tabular-nums text-[#166F64]">
          {current.ref}
        </span>
      </div>

      <div className="mt-7 flex flex-col gap-6 lg:flex-row">
        <div className="flex-1 space-y-1.5">
          {ARCHIVE_ENTRIES.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#166F64] bg-white'
                    : 'border-[#DCE5E2] bg-white/65 hover:bg-white'
                }`}
              >
                <SweepSheenOverlay />
                <div className="relative z-10 flex min-w-0 items-center gap-2.5">
                  <SweepTab />
                  <span className="truncate text-xs font-semibold text-[#14201E]">
                    {item.title}
                  </span>
                </div>
                <span className="relative z-10 shrink-0 text-[11px] tabular-nums text-[#526460]">
                  {item.readTime}
                </span>
              </button>
            );
          })}
        </div>

        <article className="group relative flex-[0.9] overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-10">
          <EditorialPlate seed={current.plateSeed} label={`${current.series} · ${current.date}`} className="h-44 w-full" />
          <p className="mt-4 text-xs font-semibold text-[#166F64]">
            {current.format} · {current.author} · {current.suburb}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold text-[#14201E]">{current.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#526460]">{current.summary}</p>
          <a
            href={`#${current.id}`}
            className="mt-5 inline-block text-xs font-semibold text-[#166F64] hover:underline"
          >
            Open Full Reading Plate →
          </a>
          <MicrofibreFoldCorner />
        </article>
      </div>
    </section>
  );
}
