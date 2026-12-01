/* Record type: Landscape Botanical Guide Index | Echo: Left 2px #166F64 squeegee pass crosses the card | Hover: Reveals read-time and dilution summary strip laterally. */
'use client';

export function Card11() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      {/* Record type: Landscape Botanical Guide Index | Echo: Left 2px #166F64 squeegee pass crosses the card | Hover: Reveals read-time and dilution summary strip laterally. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <div className="relative z-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
          Natural Cleaning Guide · 03
        </span>
        <h3 className="mt-1.5 text-lg font-semibold text-[#132A26]">
          Streak-Free Glazing with Distilled Water &amp; Vinegar
        </h3>
      </div>

      <div className="relative z-10 overflow-hidden shrink-0">
        <span className="inline-block text-xs font-medium text-[#4B6762] -translate-x-full group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
          4 min read · Zero ammonia
        </span>
      </div>
    </article>
  );
}
