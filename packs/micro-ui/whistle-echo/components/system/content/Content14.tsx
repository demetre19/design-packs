'use client';
/* Artifact: The Window & Glazing Pure-Water Spec | Echo: Squeegee Pass | Interactions: glass clarity plate sweeps 14-degree daylight pass across 000 PPM readout */
import {useState} from 'react';

export function Content14() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Artifact: The Window & Glazing Pure-Water Spec | Echo: Squeegee Pass */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="lg:col-span-5 relative overflow-hidden rounded-xl bg-white p-8 cursor-default"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-transparent via-[#E6F1EE] to-transparent"
          style={{
            transform: hovered ? 'translateX(260%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
            opacity: hovered ? 0.95 : 0.45,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
        />
        <p className="relative z-10 text-xs font-semibold text-[#166F64]">De-Ionised TDS Level</p>
        <p className="relative z-10 mt-2 text-5xl font-semibold tracking-tight text-[#122623] tabular-nums">
          000 PPM
        </p>
        <p className="relative z-10 mt-2 text-xs text-[#546E6A]">Zero mineral spotting as panes air-dry</p>
      </div>

      <div className="lg:col-span-7">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          The Window & Glazing Pure-Water Spec
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-[#122623]">
          Streak-free internal partitions and multi-storey exteriors.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#39524E]">
          De-ionised water strips dissolved salts before touching your glass, eliminating detergent films that attract Melbourne street dust.
        </p>
      </div>
    </section>
  );
}
