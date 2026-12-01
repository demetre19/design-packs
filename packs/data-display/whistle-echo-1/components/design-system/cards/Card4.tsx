/* Record type: One-Line Mutual Freedom Typographic Record | Echo: Whistle Curve gliding on hover | Hover: Breeze curve glides 4px forward while harmonic tail illuminates */
import React from 'react';
import { WhistleCurveMark } from '../echo/EchoPrimitives';

export function Card4() {
  return (
    <a
      href="#no-lock-in"
      className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8] px-6 py-5 transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#166F64] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: One-Line Mutual Freedom Typographic Record | Echo: Whistle Curve | Hover: Harmonic breeze curve draws forward */}
      <p className="text-base font-semibold tracking-[-0.015em] text-[#14201E] transition-colors group-hover:text-[#166F64]">
        No lock-in contracts — every visit renewed purely on morning results.
      </p>
      <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-[#166F64]">
        <span className="hidden sm:inline tabular-nums">EST. 2014</span>
        <WhistleCurveMark />
      </div>
    </a>
  );
}
