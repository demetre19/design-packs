/* Artifact: Annotated Technical Bibliography Catalogue | Echo: Eucalyptus Droplet beside format filters + Breath of Clearance on catalogue action | Interactions: Format pills filter bibliography without images */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const FORMATS = ['All Formats', 'Technical Bulletin', 'Field Essay', 'Audit Report', 'Visual Plate', 'Correspondence'] as const;

export function Archive8() {
  const [format, setFormat] = useState<string>('All Formats');
  const filtered =
    format === 'All Formats'
      ? ARCHIVE_ENTRIES
      : ARCHIVE_ENTRIES.filter((a) => a.format === format);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Annotated Technical Bibliography Catalogue | Echo: Eucalyptus Droplet + Breath of Clearance | Interactions: Format filters narrow bibliography list */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E2] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 08 · ANNOTATED BIBLIOGRAPHY
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Complete Reading Index by Document Format
          </h2>
        </div>

        <BreathButton href="#sds">
          <span>Full SDS Compendium</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {FORMATS.map((fmt) => {
          const active = fmt === format;
          return (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              className={`group inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                active
                  ? 'border-[#166F64] bg-white text-[#14201E]'
                  : 'border-[#DCE5E2] bg-white/60 text-[#526460] hover:bg-white'
              }`}
            >
              <EucalyptusDroplet active={active} />
              <span>{fmt}</span>
            </button>
          );
        })}
      </div>

      <ol className="mt-6 divide-y divide-[#DCE5E2] border-t border-[#DCE5E2]">
        {filtered.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-white/75 px-2 sm:flex-row sm:items-baseline"
            >
              <div className="flex min-w-0 items-baseline gap-4">
                <span className="shrink-0 text-xs font-semibold tabular-nums text-[#166F64]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#14201E] group-hover:text-[#166F64]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#526460]">{item.summary}</p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-medium tabular-nums text-[#526460]">
                {item.format} · {item.readTime}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
