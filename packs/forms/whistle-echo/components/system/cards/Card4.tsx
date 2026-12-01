'use client';
/* Record type: Tree-Nation Visit Certificate | Echo: Sapling Ring | Hover: ring rotates 60deg and reveals planting parcel coordinates */
import {useState} from 'react';

export function Card4() {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#166F64] p-6 text-white max-w-sm cursor-default"
    >
      {/* Record type: Tree-Nation Visit Certificate | Echo: Sapling Ring | Hover: ring rotates and reveals parcel */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E6F1EE]">Inverted Eco Record</span>
        <span aria-hidden="true" className="relative flex h-7 w-7 items-center justify-center">
          <span
            className="absolute inset-0 rounded-full border-2 border-[#E6F1EE] border-t-transparent"
            style={{
              transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E6F1EE]" />
        </span>
      </div>

      <p className="mt-5 text-3xl font-semibold tabular-nums">18,200+ Trees</p>
      <p className="mt-1 text-xs text-[#E6F1EE]">12.95 Hectares Reforested · 11 Countries</p>

      <p
        className="mt-4 border-t border-white/20 pt-3 text-xs text-[#E6F1EE]"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0px)' : 'translateY(4px)',
          transition: 'opacity 200ms ease-out, transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        Batch Ref · TN-WCA-2026 · 1 Visit = 1 Sapling
      </p>
    </article>
  );
}
