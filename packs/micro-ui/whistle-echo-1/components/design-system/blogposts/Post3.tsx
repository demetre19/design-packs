/* Artifact: Visual Plate-Led Glass & Daylight Essay | Echo: Microfibre Sweep across plate caption frames | Interactions: Hovering either architectural plate reveals its pure-water exposure caption */
import React from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';
import { EditorialPlate } from '../echo/EditorialPlate';

export function Post3() {
  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Visual Plate-Led Glass Essay | Echo: Microfibre Sweep | Interactions: Figure captions illuminate cleanly on plate hover */}
      <header className="max-w-3xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          VISUAL ESSAY · SOUTHBANK &amp; DOCKLANDS · 22 JUL 2026
        </p>
        <h2 className="mt-2 text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[#14201E]">
          000 PPM Deionised Glass: Eliminating Mineral Spotting on Atrium Windows
        </h2>
        <p className="mt-2 text-xs text-[#526460]">
          Photographic Plates &amp; Notes by Sofia N. · 4 min read
        </p>
      </header>

      {/* Hero architectural plate leading the body */}
      <figure className="group relative mt-7 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-3">
        <SweepSheenOverlay />
        <EditorialPlate seed="glass" label="FIG 01 · DOUBLE-HEIGHT ATRIUM PARTITION" className="h-64 w-full sm:h-80" />
        <figcaption className="relative z-10 mt-3 flex items-center justify-between gap-4 px-2 text-xs text-[#526460]">
          <span className="inline-flex items-center gap-2 font-medium text-[#14201E]">
            <SweepTab />
            Water-fed carbon pole pass prior to 8:00 AM natural sunlight entry.
          </span>
          <span className="tabular-nums text-[#166F64]">000 PPM</span>
        </figcaption>
      </figure>

      <div className="mt-8 gap-8 space-y-4 text-sm leading-[1.75] text-[#526460] md:columns-2">
        {LONGFORM_PARAGRAPHS.morningCraft.map((para, i) => (
          <p key={i} className="break-inside-avoid">
            {para}
          </p>
        ))}
      </div>

      <figure className="group relative mt-8 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] p-3">
        <SweepSheenOverlay />
        <EditorialPlate seed="sunlight" label="FIG 02 · STREAK-FREE SOUTH MELBOURNE ENTRY" className="h-44 w-full" />
        <figcaption className="relative z-10 mt-2.5 px-2 text-xs text-[#526460]">
          Deionised pure water dries completely invisible on east-facing glazing without synthetic ammonia sprays.
        </figcaption>
      </figure>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECEA] pt-5 text-xs text-[#526460]">
        <span>Sofia N. · Sustainability &amp; Commercial Glazing Lead</span>
        <a href="#windows" className="font-semibold text-[#166F64] hover:underline">
          Schedule Pure-Water Glass Audit →
        </a>
      </footer>
    </article>
  );
}
