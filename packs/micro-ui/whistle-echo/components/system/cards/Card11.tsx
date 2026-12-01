'use client';
/* Record type: Steam Extraction Spec Row | Echo: Parting Horizon | Hover: threshold widens and reveals drying window drawer */
import {useState} from 'react';

export function Card11() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-white border border-[#166F64]/12 p-6 w-full max-w-2xl cursor-default"
    >
      {/* Record type: Steam Extraction Spec Row | Echo: Parting Horizon | Hover: widens threshold and reveals drying drawer */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#166F64]">Carpet Restoration</p>
          <h3 className="mt-1 text-lg font-semibold text-[#122623]">92°C Hot-Water Steam Extraction</h3>
        </div>
        <span className="text-sm font-semibold text-[#122623] tabular-nums">HEPA Pre-Vac</span>
      </div>

      <div aria-hidden="true" className="my-4 flex items-center gap-3 overflow-hidden">
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.2,
            transform: hovered ? 'translateX(-10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.2,
            transform: hovered ? 'translateX(10px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>

      <p
        className="text-xs text-[#39524E]"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 200ms ease-out, transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        After-hours booking · Walkable before morning shift · Extends commercial tile life
      </p>
    </article>
  );
}
