'use client';
/* Artifact: The Carpet Steam Extraction Thermal Log | Echo: Squeegee Pass | Interactions: overlapping mineral specimen card passes thermal light sweep on hover */
import {useState} from 'react';

export function Content12() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8 md:p-10">
      {/* Artifact: The Carpet Steam Extraction Thermal Log | Echo: Squeegee Pass */}
      <div className="rounded-2xl bg-[#166F64] p-8 pb-16 text-white">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E6F1EE]">
          The Carpet Steam Extraction Thermal Log
        </p>
        <h2 className="mt-2 text-2xl md:text-3xl font-semibold max-w-xl">
          Restoring pile resilience and indoor air clarity after hours.
        </h2>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative -mt-10 mx-4 md:mx-8 overflow-hidden rounded-xl bg-white p-7 shadow-sm cursor-default"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-[#E6F1EE] to-transparent"
          style={{
            transform: hovered ? 'translateX(340%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
            opacity: hovered ? 0.9 : 0.35,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#122623]">92°C Deep Extraction · Plant-Based Pre-Spray</p>
            <p className="mt-1 text-xs text-[#39524E]">
              Low-moisture vacuum recovery leaves commercial carpet tiles walkable by 8:00 AM.
            </p>
          </div>
          <span className="text-sm font-semibold text-[#166F64] tabular-nums whitespace-nowrap">Dry &lt; 4 hrs</span>
        </div>
      </div>
    </section>
  );
}
