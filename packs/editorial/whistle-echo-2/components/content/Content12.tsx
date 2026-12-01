/* Artifact: The Glazing & Daylight Log | Echo: Orientation selector strips execute a lateral 2px #166F64 squeegee pass across the pane panel | Interactions: Selecting glazing zones updates daylight clarity metrics. */
'use client';

import { useState } from 'react';

export function Content12() {
  const panes = [
    { zone: 'North Facing Street Front', note: 'Morning condensation + pedestrian fingerprints cleared weekly', tool: '35cm rubber squeegee + distilled rinse' },
    { zone: 'Internal Acoustic Partitions', note: 'Boardroom glass panels free of smudge halos under LED light', tool: 'Lint-free mineral cloth + vinegar mist' },
    { zone: 'Balcony & Atrium Doors', note: 'Track vacuuming & mullion dry-buff for effortless glide', tool: 'Soft-bristle track brush + pure blade' },
  ];
  const [idx, setIdx] = useState(0);
  const current = panes[idx];

  return (
    <section className="rounded-2xl bg-gradient-to-r from-[#FFFFFF] via-[#F6F9F8] to-[#E6F0EE] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: The Glazing & Daylight Log | Echo: Orientation selector strips execute a lateral 2px #166F64 squeegee pass across the pane panel | Interactions: Selecting glazing zones updates daylight clarity metrics. */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        The Glazing &amp; Daylight Log
      </h2>
      <div className="mt-6 flex flex-wrap gap-2">
        {panes.map((p, i) => {
          const active = i === idx;
          return (
            <button
              key={p.zone}
              type="button"
              onClick={() => setIdx(i)}
              className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] px-4 py-2.5 text-xs font-semibold text-[#132A26] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.08] border-r-2 border-[#166F64] transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? 'translate-x-0'
                    : '-translate-x-[calc(100%-2px)] group-hover:translate-x-0'
                }`}
              />
              <span className="relative z-10">{p.zone}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-white/90 border border-[#D9E6E3] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-base font-medium text-[#132A26]">{current.note}</p>
        <span className="text-xs font-semibold text-[#166F64] shrink-0">{current.tool}</span>
      </div>
    </section>
  );
}
