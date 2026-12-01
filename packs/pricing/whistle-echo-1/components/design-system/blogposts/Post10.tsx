/* Artifact: Interactive Reading-Progress Chronicle (Wildcard 2) | Echo: Eucalyptus Droplet chapter rail + Whistle Curve reading completion mark | Interactions: Clicking any of the 5 chronicle beads advances reading progress smoothly */
'use client';

import React, { useState } from 'react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { EucalyptusDroplet, WhistleCurveMark } from '../echo/EchoPrimitives';

const CHAPTERS = [
  '01 · Pre-Vac Particulate Lift',
  '02 · Eucalyptus Encapsulation',
  '03 · 72°C Steam Extraction',
  '04 · Four-Hour Rapid Dry',
  '05 · Morning VOC Clarity',
] as const;

export function Post10() {
  const [chapter, setChapter] = useState(0);
  const progress = Math.round(((chapter + 1) / CHAPTERS.length) * 100);

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] p-6 md:p-10">
      {/* Artifact: Reading-Progress Restoration Chronicle | Echo: Eucalyptus Droplet chapter progress + Whistle Curve ending | Interactions: Selecting chapter beads moves reading indicator cleanly */}
      <header className="border-b border-[#DCE5E2] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#166F64]">
          <span className="font-semibold tracking-[0.06em]">
            RESTORATION CHRONICLE · WCA-ED-035 · 16 MAR 2025
          </span>
          <span className="font-semibold tabular-nums">
            Reading Progress · {progress}%
          </span>
        </div>

        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
          Hot-Water Carpet Extraction: Lifting Winter City Grit in Under Four Hours
        </h2>
        <p className="mt-2 text-xs text-[#526460]">
          By Liam K. · Hawthorn, Abbotsford &amp; CBD Corridors · 5 min read
        </p>

        {/* Progress Track */}
        <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-[#166F64] transition-all duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="shrink-0 space-y-1.5 lg:w-64">
          {CHAPTERS.map((label, i) => {
            const active = i === chapter;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setChapter(i)}
                className={`group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#166F64] font-semibold'
                    : 'text-[#526460] hover:bg-white/60'
                }`}
              >
                <EucalyptusDroplet active={active} />
                <span>{label}</span>
              </button>
            );
          })}
        </aside>

        <div className="min-w-0 flex-1 space-y-4 text-sm leading-[1.78] text-[#526460]">
          {LONGFORM_PARAGRAPHS.morningCraft.map((para, i) => (
            <p
              key={i}
              onClick={() => setChapter(i)}
              className={`rounded-xl p-3 transition-colors cursor-pointer ${
                i === chapter
                  ? 'bg-white text-[#14201E]'
                  : 'hover:bg-white/50'
              }`}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5E2] pt-5 text-xs text-[#526460]">
        <div className="inline-flex items-center gap-2 font-semibold text-[#14201E]">
          <WhistleCurveMark />
          <span>Liam K. · Operations &amp; Restoration Coordinator</span>
        </div>
        <a href="#carpet" className="font-semibold text-[#166F64] hover:underline">
          Request Afternoon Steam Turnaround →
        </a>
      </footer>
    </article>
  );
}
