/* Artifact: Truganina Colour-Coded Filing Drawer | Echo: Eucalyptus Droplet on drawer handles + Microfibre Fold on active card slips | Interactions: Switching drawer tabs slides open the corresponding series folder */
'use client';

import React, { useState } from 'react';
import { FolderOpen } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { EucalyptusDroplet, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const DRAWERS = [
  { id: 'Medical & ISO', code: 'AMBER DRAWER' },
  { id: 'Eco Formulary', code: 'GREEN DRAWER' },
  { id: 'Morning Craft', code: 'COBALT DRAWER' },
  { id: 'Client Care', code: 'MARKET ST DRAWER' },
  { id: 'Tree Nation', code: 'CANOPY DRAWER' },
] as const;

export function Archive6() {
  const [drawer, setDrawer] = useState<string>(DRAWERS[0].id);
  const files = ARCHIVE_ENTRIES.filter((a) => a.series === drawer);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 md:p-10">
      {/* Artifact: Truganina Colour-Coded Filing Drawer | Echo: Eucalyptus Droplet handles + Microfibre Fold slips | Interactions: Selecting filing drawers reveals archived series records */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#166F64]">
            <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
            ARCHIVE 06 · TRUGANINA FILING DRAWER
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Organised by Operational Drawer
          </h2>
        </div>
        <span className="text-xs font-medium tabular-nums text-[#526460]">
          {ARCHIVE_ENTRIES.length} Total Filed Records
        </span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div role="tablist" aria-label="Filing drawer selector" className="flex flex-col gap-2 lg:w-64 shrink-0">
          {DRAWERS.map((d) => {
            const active = d.id === drawer;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDrawer(d.id)}
                className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#166F64] bg-white text-[#14201E]'
                    : 'border-[#DCE5E2] bg-white/60 text-[#526460] hover:bg-white'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold">
                  <EucalyptusDroplet active={active} />
                  {d.id}
                </span>
                <span className="text-[10px] font-medium text-[#166F64]">{d.code}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 space-y-3">
          {files.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative block overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-5 pb-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526460]">
                <span className="font-semibold tabular-nums text-[#166F64]">{item.ref}</span>
                <span>{item.author} · {item.date} · {item.readTime}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-[#14201E]">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526460]">{item.summary}</p>
              <MicrofibreFoldCorner />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
