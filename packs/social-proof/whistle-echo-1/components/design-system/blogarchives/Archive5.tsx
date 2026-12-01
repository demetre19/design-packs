/* Artifact: Melbourne Seasonal Cleaning Bulletin | Echo: Breath of Clearance on seasonal index CTA + Whistle Curve on season headers | Interactions: Selecting Spring / Winter / Autumn tabs groups field notes by seasonal Melbourne weather needs */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial-data';
import { BreathButton, WhistleCurveMark } from '../echo/EchoPrimitives';

const SEASONS = ['All Seasons', 'Spring', 'Winter', 'Autumn'] as const;

export function Archive5() {
  const [season, setSeason] = useState<(typeof SEASONS)[number]>('All Seasons');
  const items =
    season === 'All Seasons'
      ? ARCHIVE_ENTRIES
      : ARCHIVE_ENTRIES.filter((a) => a.season === season);

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Melbourne Seasonal Cleaning Bulletin | Echo: Breath of Clearance + Whistle Curve | Interactions: Season selector tabs filter seasonal bulletins */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECEA] pb-6">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARCHIVE 05 · SEASONAL BULLETIN
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            Field Notes by Melbourne Season
          </h2>
        </div>

        <BreathButton href="#subscribe">
          <span>Quarterly Dispatch</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {SEASONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSeason(s)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              season === s
                ? 'bg-[#E6F0EC] text-[#166F64]'
                : 'border border-[#DCE5E2] bg-white text-[#526460] hover:text-[#14201E]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-6 gap-6 md:columns-2">
        {items.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group mb-4 block break-inside-avoid rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-5 transition-colors hover:border-[#166F64]/45 hover:bg-white"
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-[#166F64]">
              <span>{entry.season} · {entry.date}</span>
              <WhistleCurveMark />
            </div>
            <h3 className="mt-2 text-base font-semibold text-[#14201E]">
              {entry.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#526460]">
              {entry.author} · {entry.format} · {entry.readTime}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
