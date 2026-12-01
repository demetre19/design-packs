/* Artifact: Botanical Surface Specimen Plates | Echo: Mineral tonal plates carry a 2px #166F64 edge that slides across the lower caption band on hover | Interactions: Hovering any specimen plate clears its metadata strip. */
'use client';

import { ARCHIVE_ENTRIES } from '@/lib/editorial';

export function Archive7() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Botanical Surface Specimen Plates | Echo: Mineral tonal plates carry a 2px #166F64 edge that slides across the lower caption band on hover | Interactions: Hovering any specimen plate clears its metadata strip. */}
      <div className="pb-6 border-b border-[#E1ECE9] flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Surface Specimen Plates
        </h2>
        <span className="text-xs font-medium text-[#166F64]">Visual Archive · 8 Plates</span>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ARCHIVE_ENTRIES.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group relative overflow-hidden rounded-2xl border border-[#D9E6E3] flex flex-col justify-between bg-white"
          >
            <div className={`h-36 bg-gradient-to-br ${entry.plateTone} border-b border-[#E1ECE9] p-4 flex items-start justify-between`}>
              <span className="text-[11px] font-semibold text-[#166F64] tabular-nums">
                {entry.code}
              </span>
              <span className="text-[11px] text-[#4B6762]">{entry.format}</span>
            </div>

            <div className="relative overflow-hidden p-4 flex-1 flex flex-col justify-between">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <h3 className="relative z-10 text-sm font-semibold text-[#132A26] leading-snug">
                {entry.title}
              </h3>
              <p className="relative z-10 mt-3 text-[11px] text-[#4B6762]">
                {entry.date} · {entry.readTime}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
