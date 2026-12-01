/* Artifact: Seasonal Bulletin Register | Echo: 04 · The 90-Day Calibration (flanking open-air brackets expand on seasonal entry hover) | Interactions: Hovering entries widens calibrated brackets cleanly. */
'use client';

import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { CalibrationTicks } from '@/components/echo/EchoDecorators';

export function Archive1() {
  const seasons = ['Spring 2026', 'Winter 2026', 'Autumn 2026', 'Summer 2025'] as const;

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Seasonal Bulletin Register | Echo: 04 · The 90-Day Calibration | Interactions: Hovering entries widens calibrated brackets cleanly. */}
      <div className="pb-6 border-b border-[#D9E6E3]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Seasonal Field Register
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Chronological Cleaning Guides &amp; Briefs
        </h2>
      </div>

      <div className="mt-8 space-y-8">
        {seasons.map((season) => {
          const items = ARCHIVE_ENTRIES.filter((e) => e.season === season);
          return (
            <div key={season} className="flex flex-col md:flex-row gap-6">
              <div className="md:w-44 shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64] pt-2">
                {season}
              </div>
              <div className="flex-1 space-y-2">
                {items.map((entry) => (
                  <a
                    key={entry.id}
                    href={`#${entry.id}`}
                    className="group block rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] px-5 py-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#4B6762]">
                      <span>
                        {entry.date} · {entry.category}
                      </span>
                      <span>
                        {entry.format} · {entry.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#132A26]">
                      <CalibrationTicks>{entry.title}</CalibrationTicks>
                    </h3>
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
