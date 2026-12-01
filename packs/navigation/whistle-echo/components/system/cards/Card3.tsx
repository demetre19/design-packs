'use client';
/* Record type: Chemical Formulation Slip | Echo: Eucalyptus Vapor | Hover: curved brackets open outward around active dilution ratio */
import {useState} from 'react';

export function Card3() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-6 max-w-sm cursor-default"
    >
      {/* Record type: Chemical Formulation Slip | Echo: Eucalyptus Vapor | Hover: brackets widen around ratio */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">Botanical SDS #09</p>
      <h3 className="mt-2 text-lg font-semibold text-[#122623]">Eucalyptus Cineole Concentrate</h3>

      <div className="mt-5 inline-flex items-center py-1">
        <span
          aria-hidden="true"
          className="h-6 w-2 rounded-l-full border-l-2 border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(-4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
        <span className="px-2.5 text-sm font-semibold text-[#166F64] tabular-nums">90% Plant-Derived · 1:40</span>
        <span
          aria-hidden="true"
          className="h-6 w-2 rounded-r-full border-r-2 border-[#166F64]"
          style={{
            opacity: hovered ? 1 : 0.35,
            transform: hovered ? 'translateX(4px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      </div>

      <p className="mt-4 text-xs text-[#39524E]">Biodegradable · Non-caustic · Zero synthetic chlorine</p>
    </article>
  );
}
