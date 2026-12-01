/* Artifact: Curated Flagship Monograph & Marginalia Reading Queue | Echo: Microfibre Fold on lead monograph + Eucalyptus Droplet on queue items | Interactions: Clicking any queue title elevates it to the lead editorial frame */
'use client';

import React, { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { EucalyptusDroplet, MicrofibreFoldCorner } from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

export function Archive3() {
  const [featuredId, setFeaturedId] = useState(ARCHIVE_ENTRIES[0].id);
  const featured =
    ARCHIVE_ENTRIES.find((e) => e.id === featuredId) ?? ARCHIVE_ENTRIES[0];
  const rest = ARCHIVE_ENTRIES.filter((e) => e.id !== featured.id);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Curated Lead Monograph + Marginalia Reading Queue | Echo: Microfibre Fold on featured frame + Eucalyptus Droplet on receding index | Interactions: Selecting any receding title promotes it to the lead frame */}
      <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
        ARCHIVE 03 · CURATED EDITORIAL FOLIO
      </p>
      <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
        Featured Monograph &amp; Studio Queue
      </h2>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <article className="group relative flex-[1.2] overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 pb-10">
          <EditorialPlate seed={featured.plateSeed} label={`${featured.series} · ${featured.readTime}`} className="h-56 w-full" />
          <div className="mt-5 flex items-center gap-3 text-xs text-[#526460]">
            <span className="font-semibold text-[#166F64]">{featured.format}</span>
            <span aria-hidden="true">·</span>
            <span>{featured.author}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{featured.date}</span>
          </div>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            {featured.title}
          </h3>
          <p className="mt-3 text-sm leading-[1.7] text-[#526460]">{featured.summary}</p>
          <MicrofibreFoldCorner />
        </article>

        <div className="flex-1 divide-y divide-[#E6ECEA] border-t border-[#E6ECEA] lg:border-t-0">
          {rest.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFeaturedId(item.id)}
              className="group flex w-full items-start gap-3 py-3 text-left transition-colors hover:bg-[#F7F9F8] cursor-pointer px-2 rounded-lg"
            >
              <span className="mt-1">
                <EucalyptusDroplet />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#14201E] group-hover:text-[#166F64]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#526460]">
                  {item.author} · {item.date} · {item.readTime}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
