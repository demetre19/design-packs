/* Record type: Sunlit Studio Architectural Plate Card (Image-Forward) | Echo: Canopy Arch crowning the architectural plate | Hover: Translucent caption plate glides cleanly upward into view */
import React from 'react';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Card6() {
  return (
    <article
      tabIndex={0}
      className="group relative max-w-md overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#F4F8F6] focus-visible:outline-2 focus-visible:outline-[#166F64]"
    >
      {/* Record type: Sunlit Studio Architectural Plate Card | Echo: Canopy Arch | Hover: Architectural caption drawer lifts cleanly upward */}
      <CanopyArchCrown />

      {/* Crisp daylight architectural studio SVG plate */}
      <div className="relative h-64 w-full overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 260"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="sunWash" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#E6F0EC" />
              <stop offset="100%" stopColor="#D7E6E0" />
            </linearGradient>
          </defs>
          <rect width="420" height="260" fill="url(#sunWash)" />
          <polygon points="80,0 240,0 320,260 150,260" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="42" y="136" width="336" height="10" rx="5" fill="#166F64" fillOpacity="0.16" />
          <rect x="56" y="42" width="124" height="94" rx="8" fill="#FFFFFF" fillOpacity="0.8" stroke="#DCE5E2" />
          <circle cx="332" cy="84" r="36" fill="#166F64" fillOpacity="0.09" />
          <path d="M318 96 Q332 64 348 92" stroke="#166F64" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>

        <div className="absolute top-4 left-4 text-[11px] font-semibold tracking-[0.04em] text-[#166F64]">
          PLATE 06 · 07:40 AM
        </div>

        {/* Hover-revealed secondary caption layer */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-2xl border border-[#DCE5E2] bg-white/95 p-4 opacity-95 backdrop-blur-sm transition-all duration-[230ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#14201E]">
              Mercer Design Studio Floor
            </h3>
            <span className="text-[11px] font-medium tabular-nums text-[#166F64]">420 sqm</span>
          </div>
          <p className="mt-1 max-h-0 overflow-hidden text-xs text-[#526460] opacity-0 transition-all duration-[230ms] group-hover:max-h-14 group-hover:opacity-100 group-focus-visible:max-h-14 group-focus-visible:opacity-100">
            Atrium glass, timber drafting desks, and 90% eucalyptus air clarity before first arrivals.
          </p>
        </div>
      </div>
    </article>
  );
}
