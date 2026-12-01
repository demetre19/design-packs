/* Record type: Inverted Truganina & South Melbourne Hub Plate | Echo: 05 The Sunlit Threshold — 18-degree clear light beam sweeps softly across dark #132A26 hub card | Hover: Passes 18deg morning threshold beam across the dark surface. */
'use client';

export function Card15() {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-[#132A26] text-white p-7 max-w-md">
      {/* Record type: Inverted Truganina & South Melbourne Hub Plate | Echo: 05 The Sunlit Threshold — 18-degree clear light beam sweeps softly across dark #132A26 hub card | Hover: Passes 18deg morning threshold beam across the dark surface. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-8 left-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-4 rotate-[18deg] group-hover:translate-x-[260px] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <p className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A7D8D1]">
        Melbourne Operations
      </p>
      <h3 className="relative z-10 mt-2 text-lg font-semibold">
        South Melbourne &amp; Truganina HQ
      </h3>
      <p className="relative z-10 mt-2 text-xs leading-relaxed text-[#C8E4DF]">
        Suite 65, Level 4/80 Market St, South Melbourne VIC 3205 · Dispatched daily across inner
        suburbs.
      </p>
    </article>
  );
}
