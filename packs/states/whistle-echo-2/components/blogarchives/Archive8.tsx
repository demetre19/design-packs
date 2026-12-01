/* Artifact: Asymmetric Architectural Monograph Plates | Echo: 05 · The Sunlit Threshold (18-degree clear light beam glides across architectural plates on hover) | Interactions: Hovering alternating plates sweeps morning light across summaries. */
'use client';

import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Archive8() {
  const entries = ARCHIVE_ENTRIES.slice(0, 6);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Asymmetric Architectural Monograph Plates | Echo: 05 · The Sunlit Threshold | Interactions: Hovering alternating plates sweeps morning light across summaries. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Architectural Care Plates
      </h2>

      <div className="mt-6 space-y-4">
        {entries.map((entry, idx) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group relative overflow-hidden rounded-2xl bg-white border border-[#D9E6E3] flex flex-col md:flex-row items-stretch"
          >
            <div
              className={`md:w-56 shrink-0 min-h-[110px] bg-gradient-to-br ${entry.plateTone} border-b md:border-b-0 md:border-r border-[#E1ECE9] p-5 flex flex-col justify-between`}
            >
              <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                Plate 0{idx + 1}
              </span>
              <span className="text-[11px] text-[#4B6762]">{entry.category}</span>
            </div>

            <div className="relative overflow-hidden flex-1 p-6 flex flex-col justify-between bg-[#E1EEEC]/40">
              <SunlitShaft />
              <div className="relative z-10 flex flex-wrap justify-between gap-2 text-xs text-[#4B6762]">
                <span>{entry.series}</span>
                <span>
                  {entry.date} · {entry.readTime}
                </span>
              </div>
              <h3 className="relative z-10 mt-2 text-base font-semibold text-[#132A26]">
                {entry.title}
              </h3>
              <p className="relative z-10 mt-1.5 text-sm text-[#4B6762]">{entry.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
